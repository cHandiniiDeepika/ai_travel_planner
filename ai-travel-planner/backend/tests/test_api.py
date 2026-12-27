from uuid import uuid4

from fastapi.testclient import TestClient

from app.database.database import create_db_and_tables
from app.main import app

create_db_and_tables()
client = TestClient(app)


def test_health_check():
    response = client.get('/api/health')
    assert response.status_code == 200
    assert response.json()['status'] == 'ok'


def test_destinations_endpoint():
    response = client.get('/api/destinations')
    assert response.status_code == 200
    assert isinstance(response.json(), list)


def test_plan_trip_endpoint():
    payload = {
        'start_city': 'Hyderabad',
        'destination': 'Tirupati',
        'start_date': '2026-11-05',
        'end_date': '2026-11-07',
        'travelers': 2,
        'budget': 12000,
        'travel_style': 'comfortable',
        'interests': ['spiritual', 'food'],
        'food_preferences': 'vegetarian',
        'transportation': 'train',
        'accommodation': 'budget',
        'pace': 'balanced',
        'requirements': 'Need vegetarian food nearby.',
    }
    response = client.post('/api/plan-trip', json=payload)
    assert response.status_code == 200
    data = response.json()
    assert data['destination'] == 'Tirupati'
    assert data['start_city'] == 'Hyderabad'
    assert len(data['days']) == 3
    assert len({
        (day['morning'], day['afternoon'], day['evening'])
        for day in data['days']
    }) == 3
    assert data['days'][0]['route'] == {
        'from': 'Hyderabad',
        'to': 'Tirupati',
        'stops': ['Hyderabad', 'Tirupati'],
    }
    assert data['days'][1]['route']['to'] == 'Tirumala'
    assert data['days'][2]['route']['to'] == 'Tiruchanur'


def test_assistant_chat_endpoint():
    response = client.post('/api/assistant/chat', json={'message': 'Plan a 3-day trip to Tirupati within ₹10,000.'})
    assert response.status_code == 200
    body = response.json()
    assert 'answer' in body
    assert 'Tirupati' in body['answer'] or 'trip' in body['answer'].lower()


def test_recommendations_endpoint():
    response = client.get('/api/recommendations?interests=spiritual,food&budget=12000&duration_days=3')
    assert response.status_code == 200
    recommendations = response.json()
    assert isinstance(recommendations, list)
    assert len(recommendations) >= 1


def test_analytics_endpoint():
    response = client.get('/api/analytics')
    assert response.status_code == 200
    data = response.json()
    assert 'average_trip_budget' in data
    assert 'most_recommended_destination' in data


def test_register_and_login_and_itinerary_crud():
    email = f"testuser-{uuid4().hex}@example.com"
    register_response = client.post('/api/auth/register', json={
        'name': 'Test User',
        'email': email,
        'password': 'securepass123',
    })
    assert register_response.status_code == 200
    register_data = register_response.json()
    assert 'token' in register_data

    login_response = client.post('/api/auth/login', json={
        'email': email,
        'password': 'securepass123',
    })
    assert login_response.status_code == 200
    token = login_response.json()['token']
    headers = {'Authorization': f'Bearer {token}'}

    generated_itinerary = {
        'destination': 'Goa',
        'days': [{'day': 1, 'morning': 'Visit Old Goa'}],
    }
    create_response = client.post('/api/itineraries', json={
        'destination': 'Goa',
        'start_date': '2026-12-10',
        'end_date': '2026-12-13',
        'budget': 18000,
        'travel_style': 'comfortable',
        'generated_itinerary': generated_itinerary,
    }, headers=headers)
    assert create_response.status_code == 200
    itinerary_id = create_response.json()['id']
    assert create_response.json()['generated_itinerary'] == generated_itinerary

    list_response = client.get('/api/itineraries', headers=headers)
    assert list_response.status_code == 200
    saved_itinerary = next(item for item in list_response.json() if item['id'] == itinerary_id)
    assert saved_itinerary['generated_itinerary'] == generated_itinerary

    update_response = client.put(f'/api/itineraries/{itinerary_id}', json={'budget': 20000}, headers=headers)
    assert update_response.status_code == 200
    assert update_response.json()['budget'] == 20000

    delete_response = client.delete(f'/api/itineraries/{itinerary_id}', headers=headers)
    assert delete_response.status_code == 200
    assert delete_response.json()['deleted'] is True


def test_admin_user_list_is_restricted_to_configured_email(monkeypatch):
    email = f"admin-{uuid4().hex}@example.com"
    register_response = client.post('/api/auth/register', json={
        'name': 'Admin Test User',
        'email': email,
        'password': 'securepass123',
    })
    assert register_response.status_code == 200
    headers = {'Authorization': f"Bearer {register_response.json()['token']}"}

    preference_response = client.post('/api/plan-trip', headers=headers, json={
        'start_city': 'Hyderabad',
        'destination': 'Andhra Pradesh',
        'start_date': '2026-11-10',
        'end_date': '2026-11-12',
        'travelers': 3,
        'budget': 24000,
        'travel_style': 'budget',
        'interests': ['temples', 'food'],
        'food_preferences': 'vegetarian',
        'transportation': 'train',
        'accommodation': 'budget',
        'pace': 'relaxed',
        'requirements': 'Step-free paths preferred.',
    })
    assert preference_response.status_code == 200
    assert preference_response.json()['days'][0]['route']['to'] == 'Tirupati'

    monkeypatch.setenv('ADMIN_EMAILS', 'another-admin@example.com')
    forbidden_response = client.get('/api/admin/users', headers=headers)
    assert forbidden_response.status_code == 403

    monkeypatch.setenv('ADMIN_EMAILS', email.upper())
    allowed_response = client.get('/api/admin/users', headers=headers)
    assert allowed_response.status_code == 200
    user = next(item for item in allowed_response.json() if item['email'] == email)
    assert user['name'] == 'Admin Test User'
    assert 'password_hash' not in user
    assert len(user['preferences']) == 1
    preference = user['preferences'][0]
    assert preference['destination'] == 'Andhra Pradesh'
    assert preference['interests'] == ['temples', 'food']
    assert preference['food_preferences'] == 'vegetarian'
    assert preference['accommodation'] == 'budget'
    assert preference['requirements'] == 'Step-free paths preferred.'
    assert preference['generated_itinerary']['destination'] == 'Andhra Pradesh'
    assert len(preference['generated_itinerary']['days']) == 3
    assert preference['generated_itinerary']['budget_estimate']['estimated_total'] == 24000
