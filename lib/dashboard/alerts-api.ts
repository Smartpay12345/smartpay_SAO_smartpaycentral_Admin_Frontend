import { call } from './call'
import type { AlertsSummary, AlertsList, AlertTab } from './alerts-types'

export type AlertPriority = 'high' | 'medium' | 'low'

export const ALERT_KEYS = {
  all: ['smartpay-alerts'] as const,
  summary: () => [...ALERT_KEYS.all, 'summary'] as const,
  list: (tab: AlertTab, priority?: AlertPriority) =>
    [...ALERT_KEYS.all, 'list', { tab, priority }] as const,
}

export const alertsApi = {
  summary: () => call<AlertsSummary>('alerts-summary', {}),
  list: (p: { tab?: AlertTab; priority?: AlertPriority; page?: number; page_size?: number } = {}) =>
    call<AlertsList>('alerts-list', { ...p, tab: p.tab === 'all' ? undefined : p.tab }),
  markRead: (alert_id: string) => call<{ ok: boolean; unread: number }>('alerts-read', { alert_id }),
  markAllRead: () => call<{ ok: boolean; unread: number }>('alerts-read', { all: true }),
}

