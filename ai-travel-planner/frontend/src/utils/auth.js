export const AUTH_CHANGED_EVENT = 'travel-planner-auth-changed';

export function readStoredAccount() {
  const isAuthenticated = Boolean(localStorage.getItem('travel-planner-token'));
  if (!isAuthenticated) {
    return { isAuthenticated: false, user: null, error: '' };
  }

  const serializedUser = localStorage.getItem('travel-planner-user');
  if (!serializedUser) {
    return {
      isAuthenticated,
      user: null,
      error: 'You are signed in, but account details are unavailable.',
    };
  }

  try {
    const user = JSON.parse(serializedUser);
    if (!user || typeof user.name !== 'string' || typeof user.email !== 'string') {
      return {
        isAuthenticated,
        user: null,
        error: 'Saved account details are incomplete. Sign out and sign in again.',
      };
    }
    return { isAuthenticated, user, error: '' };
  } catch {
    return {
      isAuthenticated,
      user: null,
      error: 'Saved account details could not be read. Sign out and sign in again.',
    };
  }
}

export function notifyAuthChanged() {
  window.dispatchEvent(new Event(AUTH_CHANGED_EVENT));
}

export function signOut() {
  localStorage.removeItem('travel-planner-token');
  localStorage.removeItem('travel-planner-user');
  notifyAuthChanged();
}
