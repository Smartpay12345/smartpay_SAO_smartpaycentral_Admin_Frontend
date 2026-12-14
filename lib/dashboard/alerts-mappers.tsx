import type { ReactNode } from 'react'
import { Complete, Update, Add, Warn, Orders, Location } from '@/components/icons'
import { formatAlertTime } from '@/lib/utils/date'
import type { Alert } from '@/lib/types/alert'
import type { AlertIconKey, ApiAlert } from './alerts-types'

const ICONS: Record<AlertIconKey, { node: ReactNode; bg: string }> = {
  warning: { node: <Warn />, bg: 'bg-[#FFDAD6]' },
  user_plus: { node: <Add />, bg: 'bg-[#D6E3FF]' },
  clock: { node: <Update />, bg: 'bg-[#FCDBD8]' },
  report: { node: <Complete />, bg: 'bg-[#9CF7A2]' },
  order: { node: <Orders />, bg: 'bg-[#FFDAD680]' },
  station: { node: <Location />, bg: 'bg-blue-50' },
  bell: { node: <Update />, bg: 'bg-[#FCDBD8]' },
}

export function toAlert(a: ApiAlert): Alert {
  const v = ICONS[a.icon] ?? ICONS.bell
  return {
    id: a.id,
    icon: v.node,
    iconBg: v.bg,
    title: a.title,
    description: a.message,
    timeAgo: formatAlertTime(a.time),
    read: a.is_read,
    priority: a.is_high_priority ? 'high' : undefined,
    category: a.category,
    linkLabel: a.action?.label,
  }
}