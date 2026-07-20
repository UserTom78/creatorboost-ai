export interface AuthUser {
  id: string
  displayName: string
  isGuest: boolean
  plan: 'free' | 'pro'
}

/**
 * Auth abstraction.
 *
 * The rest of the app talks to `authService`, never to a specific provider.
 * Today only GuestAuthProvider exists, so every visitor is a local guest —
 * no sign-up, no network call. To add Firebase Auth, Supabase Auth, Clerk,
 * or a custom backend later:
 *
 *   1. Implement the AuthProvider interface below in a new file
 *      (e.g. services/authProviders/firebaseAuthProvider.ts).
 *   2. Register it in the `providers` map at the bottom of this file.
 *   3. Flip `activeProviderKey`.
 *
 * No UI component imports a provider directly, so none of them need to
 * change when the backing provider changes.
 */
export interface AuthProvider {
  name: string
  getCurrentUser(): AuthUser
  signOut(): Promise<void>
}

const GUEST_ID_KEY = 'cb_guest_id_v1'

function getOrCreateGuestId(): string {
  let id = localStorage.getItem(GUEST_ID_KEY)
  if (!id) {
    id = `guest-${Math.random().toString(36).slice(2, 10)}`
    localStorage.setItem(GUEST_ID_KEY, id)
  }
  return id
}

class GuestAuthProvider implements AuthProvider {
  name = 'guest'

  getCurrentUser(): AuthUser {
    return {
      id: getOrCreateGuestId(),
      displayName: 'Guest Creator',
      isGuest: true,
      plan: 'free'
    }
  }

  async signOut(): Promise<void> {
    // Guests have nothing server-side to sign out of. Clearing local data
    // is a separate, explicit action available in Settings.
  }
}

const providers: Record<string, AuthProvider> = {
  guest: new GuestAuthProvider()
}

const activeProviderKey: keyof typeof providers = 'guest'

export const authService: AuthProvider = providers[activeProviderKey]
