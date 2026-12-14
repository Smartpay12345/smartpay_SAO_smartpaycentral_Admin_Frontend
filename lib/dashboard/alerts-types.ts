export type AlertTab = 'all' | 'unread' | 'system'
export type AlertIconKey = 'warning' | 'order' | 'user_plus' | 'station' | 'report' | 'clock' | 'bell'
export type AlertActionTarget = 'station' | 'manager' | 'order' | 'settlement' | 'daily_report'

export interface AlertsSummary { unread: number; high_unread: number; total: number }

export interface ApiAlert {
  id: string
  kind: string
  category: 'operational' | 'system'
  icon: AlertIconKey
  priority: 'high' | 'medium' | 'low'
  priority_label: string
  is_high_priority: boolean
  title: string
  message: string
  time: string // UTC ISO
  is_read: boolean
  resolved: boolean
  station: { id: string; name: string } | null
  action: { label: string; target: AlertActionTarget; id: string; station_id: string | null; date: string | null } | null
}

export interface AlertsList {
  tab: AlertTab
  counts: { all: number; unread: number; system: number; system_unread: number; high_unread: number }
  pagination: { page: number; page_size: number; total: number; total_pages: number; showing_from: number; showing_to: number }
  has_more: boolean
  alerts: ApiAlert[]
}