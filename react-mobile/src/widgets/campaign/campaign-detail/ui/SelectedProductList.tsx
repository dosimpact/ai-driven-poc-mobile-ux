import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { type CampaignDetailProduct } from '@/entities/campaign/model/campaign-detail'

interface SelectedProductListProps {
  products: CampaignDetailProduct[]
  onRemove?: (productId: string) => void
}

function SelectedProductList({ products, onRemove }: SelectedProductListProps) {
  if (products.length === 0) {
    return <p className="text-sm text-muted-foreground">선택된 상품이 없습니다.</p>
  }

  return (
    <ul className="flex flex-wrap gap-2">
      {products.map((product) => {
        return (
          <li
            key={product.id}
            className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs"
          >
            <span className="max-w-[14rem] truncate">{product.itemName}</span>
            {onRemove ? (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-6 w-6 text-muted-foreground"
                onClick={() => onRemove(product.id)}
                aria-label={`${product.itemName} 제거`}
              >
                <X className="h-3.5 w-3.5" />
              </Button>
            ) : null}
          </li>
        )
      })}
    </ul>
  )
}

export { SelectedProductList }
