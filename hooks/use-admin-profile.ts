// 'use client'
// import { useQuery } from '@tanstack/react-query'
// import { profileApi } from '@/lib/dashboard/profile-api'

// export function useAdminProfile(enabled = true) {
//   return useQuery({
//     queryKey: ['smartpay-profile'],
//     queryFn: async () => (await profileApi.get()).profile,
//     enabled, // pass the modal's `open` state so it only fetches when opened
//     staleTime: 5 * 60_000,
//   })
// }

'use client'
import { useEndpoint } from '@/hooks/use-endpoint'
import { profileApi } from '@/lib/dashboard/profile-api'

export function useAdminProfile(enabled = true) {
  return useEndpoint('profile', null, async () => (await profileApi.get()).profile, { enabled })
}