'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { FilterDropdown } from '@/components/dashboard/filter-dropdown'
import { AlertCard } from '@/components/dashboard/alerts/alert-card'
import { AsyncPanel } from '@/lib/dashboard/async-panel'
import { CheckCheck } from 'lucide-react'
import { useInfiniteEndpoint } from '@/hooks/use-endpoint'
import { toFormError } from '@/lib/auth/api'
import { AlertPriority, alertsApi } from '@/lib/dashboard/alerts-api'
import { toAlert } from '@/lib/dashboard/alerts-mappers'
import type { AlertActionTarget, AlertTab, ApiAlert } from '@/lib/dashboard/alerts-types'

const PRIORITIES: Record<string, AlertPriority | undefined> = {
  'All Priorities': undefined,
  High: 'high',
  Medium: 'medium',
  Low: 'low',
}

// where an alert's action button goes (see the notes: these open the module page)
const ROUTES: Record<AlertActionTarget, string> = {
  station: '/dashboard/inventory',
  manager: '/dashboard/managers',
  order: '/dashboard/manage-orders',
  settlement: '/dashboard/settlement',
  daily_report: '/dashboard/inventory',
}

export default function AlertsPage() {
  const router = useRouter()
  const queryClient = useQueryClient()
  const [tab, setTab] = useState<AlertTab>('all')
  const [priorityFilter, setPriorityFilter] = useState('All Priorities')
  const priority = PRIORITIES[priorityFilter]

  const list = useInfiniteEndpoint('alerts-list', { tab, priority }, (page) =>
    alertsApi.list({ tab, priority, page, page_size: 10 }),
  )
  const rows = list.pages?.flatMap((p) => p.alerts) ?? []
  const counts = list.pages?.[0]?.counts // drives the three tab numbers

  function refresh() {
    void queryClient.invalidateQueries({ queryKey: ['alerts-list'] })
    void queryClient.invalidateQueries({ queryKey: ['alerts-summary'] }) // sidebar badge
  }

  const markRead = useMutation({
    mutationFn: (id: string) => alertsApi.markRead(id),
    onSuccess: refresh,
    onError: (e) => toast.error(toFormError(e).message),
  })
  const markAll = useMutation({
    mutationFn: () => alertsApi.markAllRead(),
    onSuccess: refresh,
    onError: (e) => toast.error(toFormError(e).message),
  })

  function openAction(a: ApiAlert) {
    if (!a.is_read) markRead.mutate(a.id)
    if (a.action) router.push(ROUTES[a.action.target])
  }

  return (
    <div className="space-y-6 bg-white p-6 sm:rounded-lg sm:border sm:border-gray-200">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold">Alerts & Notifications</h1>
          <p className="text-sm text-gray-500">Review and manage system-wide operational alerts across all stations.</p>
        </div>
        <div className="flex gap-3">
          <FilterDropdown options={Object.keys(PRIORITIES)} value={priorityFilter} onChange={setPriorityFilter} />
          <Button
            onClick={() => markAll.mutate()}
            disabled={markAll.isPending || counts?.unread === 0}
            variant="outline"
            className="border-red-200 bg-red-50 text-primary hover:bg-red-100"
          >
            <CheckCheck/> Mark all as read
          </Button>
        </div>
      </div>

      <div className="flex gap-6 border-b text-sm">
        <button onClick={() => setTab('all')} className={tab === 'all' ? 'border-b-2 border-primary pb-2 font-medium text-primary' : 'pb-2 text-gray-400'}>
          All Alerts{counts ? ` (${counts.all})` : ''}
        </button>
        <button onClick={() => setTab('unread')} className={tab === 'unread' ? 'border-b-2 border-primary pb-2 font-medium text-primary' : 'pb-2 text-gray-400'}>
          Unread{counts ? ` (${counts.unread})` : ''}
        </button>
        <button onClick={() => setTab('system')} className={tab === 'system' ? 'border-b-2 border-primary pb-2 font-medium text-primary' : 'pb-2 text-gray-400'}>
          System{counts ? ` (${counts.system})` : ''}
        </button>
      </div>

      <div className="space-y-3">
        <AsyncPanel state={{ data: list.pages, error: list.error, retry: list.retry }} height="h-40">
          {() =>
            rows.length === 0 ? (
              <p className="p-6 text-center text-sm text-gray-400">No alerts to show.</p>
            ) : (
              <>
                {rows.map((a) => (
                  <AlertCard key={a.id} alert={toAlert(a)} onLinkClick={() => openAction(a)} />
                ))}
              </>
            )
          }
        </AsyncPanel>
      </div>

      {list.hasMore && (
        <div className="flex justify-center">
          <button
            onClick={list.loadMore}
            disabled={list.loadingMore}
            className="rounded-lg border px-4 py-2 text-sm text-gray-500 hover:bg-gray-50 disabled:opacity-50"
          >
            {list.loadingMore ? 'Loading...' : 'Load More Notifications'}
          </button>
        </div>
      )}
    </div>
  )
}