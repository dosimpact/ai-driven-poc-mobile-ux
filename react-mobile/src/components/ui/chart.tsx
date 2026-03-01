import * as React from 'react'
import * as RechartsPrimitive from 'recharts'
import { cn } from '@/lib/utils'

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    color?: string
  }
>

interface ChartContextValue {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextValue | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error('useChart must be used within a <ChartContainer />')
  }

  return context
}

const ChartContainer = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<'div'> & {
    config: ChartConfig
    children: React.ReactElement
  }
>(({ id, className, children, config, style, ...props }, ref) => {
  const uniqueId = React.useId().replace(/:/g, '')
  const chartId = `chart-${id ?? uniqueId}`

  const cssVariables = React.useMemo(() => {
    return Object.entries(config).reduce((acc, [key, value]) => {
      if (value.color) {
        acc[`--color-${key}`] = value.color
      }
      return acc
    }, {} as Record<string, string>)
  }, [config])

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        data-chart={chartId}
        ref={ref}
        className={cn(
          'flex h-[220px] w-full items-center justify-center text-xs',
          className,
        )}
        style={{ ...cssVariables, ...style }}
        {...props}
      >
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
})
ChartContainer.displayName = 'ChartContainer'

const ChartTooltip = RechartsPrimitive.Tooltip

type TooltipPayloadItem = {
  color?: string
  name?: string
  dataKey?: string | number
  value?: number | string
}

interface ChartTooltipContentProps extends React.ComponentProps<'div'> {
  active?: boolean
  payload?: TooltipPayloadItem[]
  label?: string | number
  hideLabel?: boolean
  formatter?: (
    value: number | string,
    name: string,
    item: TooltipPayloadItem,
    index: number,
  ) => React.ReactNode
}

function resolveItemConfig(
  item: TooltipPayloadItem,
  config: ChartConfig,
) {
  const key = String(item.dataKey ?? item.name ?? '')
  const itemConfig = config[key]

  return {
    key,
    label: itemConfig?.label ?? item.name ?? key,
    color: item.color ?? itemConfig?.color ?? 'hsl(var(--muted-foreground))',
  }
}

const ChartTooltipContent = React.forwardRef<
  HTMLDivElement,
  ChartTooltipContentProps
>(({ active, payload, label, hideLabel = false, formatter, className }, ref) => {
  const { config } = useChart()

  if (!active || !payload || payload.length === 0) {
    return null
  }

  return (
    <div
      ref={ref}
      className={cn(
        'min-w-[148px] rounded-md border bg-background/95 px-2 py-1 text-[11px] shadow-sm backdrop-blur-sm',
        className,
      )}
    >
      {!hideLabel ? (
        <p className="mb-1 whitespace-nowrap font-semibold text-foreground">{label}</p>
      ) : null}
      <div className="space-y-1">
        {payload.map((item, index) => {
          const itemConfig = resolveItemConfig(item, config)
          const value = item.value

          if (value === undefined || value === null) {
            return null
          }

          return (
            <p
              key={`${itemConfig.key}-${index}`}
              className="flex items-center justify-between gap-2 text-muted-foreground"
            >
              <span className="inline-flex min-w-0 items-center gap-1">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: itemConfig.color }}
                />
                <span className="truncate">{itemConfig.label}</span>
              </span>
              <span className="whitespace-nowrap font-medium text-foreground">
                {formatter
                  ? formatter(value, String(itemConfig.label), item, index)
                  : String(value)}
              </span>
            </p>
          )
        })}
      </div>
    </div>
  )
})
ChartTooltipContent.displayName = 'ChartTooltipContent'

export { ChartContainer, ChartTooltip, ChartTooltipContent }
