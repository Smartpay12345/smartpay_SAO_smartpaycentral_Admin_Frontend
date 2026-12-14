'use client'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { alertsApi, ALERT_KEYS } from '@/lib/dashboard/alerts-api'

function useInvalidateAlerts() {
  const qc = useQueryClient()
  return () => Object.values(ALERT_KEYS).forEach((k) => qc.invalidateQueries({ queryKey: [k] }))
}

export function useMarkAlertsRead() {
  const invalidate = useInvalidateAlerts()
  return useMutation({ mutationFn: alertsApi.markRead, onSettled: invalidate })
}

export function useMarkAllAlertsRead() {
  const invalidate = useInvalidateAlerts()
  return useMutation({ mutationFn: () => alertsApi.markAllRead(), onSettled: invalidate })
}