import { useAuth } from './useAuth'

export function useUser() {
  const { user, profile, isAuthenticated } = useAuth()

  return {
    user,
    profile,
    isAuthenticated,
    isAdmin: profile?.id ? true : false
  }
}