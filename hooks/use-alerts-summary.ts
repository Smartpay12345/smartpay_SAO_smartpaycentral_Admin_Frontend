'use client'

import { useEndpoint } from '@/hooks/use-endpoint'
import { alertsApi } from '@/lib/dashboard/alerts-api'

export function useAlertsSummary(enabled = true) {
  return useEndpoint('alerts-summary', null, () => alertsApi.summary(), { refetchInterval: 60_000, enabled })
}

