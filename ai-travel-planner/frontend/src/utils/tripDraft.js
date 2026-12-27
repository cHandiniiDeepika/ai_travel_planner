const TRIP_DRAFT_KEY = 'travel-planner-trip-draft';

export function readTripDraft() {
  try {
    const saved = sessionStorage.getItem(TRIP_DRAFT_KEY);
    if (!saved) return null;
    const draft = JSON.parse(saved);
    return draft && typeof draft === 'object' ? draft : null;
  } catch (error) {
    console.error('Unable to restore the trip-planning draft.', error);
    return null;
  }
}

export function writeTripDraft(draft) {
  try {
    sessionStorage.setItem(TRIP_DRAFT_KEY, JSON.stringify(draft));
  } catch (error) {
    console.error('Unable to save the trip-planning draft.', error);
  }
}
