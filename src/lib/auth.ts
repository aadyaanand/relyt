// Simple client-side session management
// In production, this should be replaced with proper NextAuth session handling

export interface User {
  id: string
  name: string | null
  email: string | null
  image: string | null
}

const USER_KEY = 'lyt_user'

export function saveUser(user: User) {
  if (typeof window !== 'undefined') {
    localStorage.setItem(USER_KEY, JSON.stringify(user))
  }
}

export function getUser(): User | null {
  if (typeof window !== 'undefined') {
    const userStr = localStorage.getItem(USER_KEY)
    if (userStr) {
      try {
        return JSON.parse(userStr)
      } catch {
        return null
      }
    }
  }
  return null
}

export function removeUser() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(USER_KEY)
  }
}

export function isAuthenticated(): boolean {
  return getUser() !== null
}


