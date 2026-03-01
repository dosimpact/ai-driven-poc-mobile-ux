import { Bell, BarChart3, Home, Megaphone, UserCircle } from 'lucide-react'

const items = [
  { id: 'dashboard', label: '대시보드', icon: Home },
  { id: 'campaign', label: '캠페인', icon: Megaphone },
  { id: 'insight', label: '인사이트', icon: BarChart3 },
  { id: 'reporting', label: '리포트', icon: Bell },
]

type TabId = 'dashboard' | 'campaign' | 'insight' | 'reporting'

interface BottomNavigationProps {
  value: TabId
  onChange: (value: TabId) => void
}

function BottomNavigation({ value, onChange }: BottomNavigationProps) {
  return (
    <nav className="sticky bottom-0 left-0 border-t border-border bg-background/95 px-2 py-2 backdrop-blur">
      <ul className="mx-auto flex max-w-sm items-center justify-between rounded-2xl bg-card p-1 shadow-sm">
        {items.map((item) => {
          const isActive = value === item.id
          const Icon = item.icon
          return (
            <li key={item.id} className="w-full">
              <button
                type="button"
                onClick={() => onChange(item.id as TabId)}
                className={`flex w-full flex-col items-center gap-1 rounded-xl px-2 py-2 text-xs font-medium transition ${
                  isActive
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
                aria-current={isActive ? 'page' : undefined}
                aria-label={item.label}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </button>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export { BottomNavigation }
