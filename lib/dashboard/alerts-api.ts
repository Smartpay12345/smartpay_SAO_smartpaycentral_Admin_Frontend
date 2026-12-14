import { call } from './call'
import type { AlertsSummary, AlertsList, AlertTab } from './alerts-types'

export const alertsApi = {
  summary: () => call<AlertsSummary>('alerts-summary', {}),
  list: (p: { tab?: AlertTab; priority?: string; page?: number; page_size?: number } = {}) =>
    call<AlertsList>('alerts-list', { ...p, tab: p.tab === 'all' ? undefined : p.tab }),
  markRead: (alert_id: string) => call<{ ok: boolean; unread: number }>('alerts-read', { alert_id }),
  markAllRead: () => call<{ ok: boolean; unread: number }>('alerts-read', { all: true }),
}