import { call } from './call'

export interface AdminProfile {
  id: string
  full_name: string
  email: string
  phone: string | null
  avatar_url: string | null
  role: string
  role_label: string
  status: string
  last_sign_in_at: string | null
  created_at: string
}

export const profileApi = {
  get: () => call<{ profile: AdminProfile }>('profile', {}),
}