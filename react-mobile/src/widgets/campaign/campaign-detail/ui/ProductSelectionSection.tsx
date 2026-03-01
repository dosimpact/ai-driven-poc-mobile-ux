import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { type CampaignDetailProduct } from '@/entities/campaign/model/campaign-detail'
import { SelectedProductList } from './SelectedProductList'

interface ProductSelectionSectionProps {
  products: CampaignDetailProduct[]
  selectedProductIds: string[]
  onToggleProduct: (productId: string, nextValue: boolean) => void
}

function ProductSelectionSection({
  products,
  selectedProductIds,
  onToggleProduct,
}: ProductSelectionSectionProps) {
  const [query, setQuery] = useState('')

  const selectedProducts = useMemo(
    () =>
      products.filter((product) => selectedProductIds.includes(product.id)),
    [products, selectedProductIds],
  )

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    if (!normalizedQuery) {
      return products
    }

    return products.filter((product) => {
      const haystack = [
        product.itemName,
        product.itemId,
        product.vendorItemId,
        product.id,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(normalizedQuery)
    })
  }, [query, products])

  return (
    <section className="rounded-xl border bg-card p-3">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-base font-semibold">광고 상품 설정</h2>
        <p className="text-sm text-muted-foreground">{selectedProductIds.length}개 선택됨</p>
      </div>

      <Label htmlFor="product-search" className="text-sm font-medium">
        상품 검색
      </Label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          id="product-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="pl-9"
          placeholder="상품명, 상품ID로 검색"
        />
      </div>

      <div className="mt-3 rounded-lg border border-dashed p-2">
        <p className="mb-1.5 text-xs text-muted-foreground">선택 상품</p>
        <SelectedProductList
          products={selectedProducts}
          onRemove={(productId) => onToggleProduct(productId, false)}
        />
      </div>

      <div className="mt-4 space-y-2">
        {filteredProducts.length === 0 ? (
          <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">
            검색 조건에 맞는 상품이 없습니다.
          </p>
        ) : (
          <ul className="space-y-1.5">
            {filteredProducts.map((product) => {
              const checked = selectedProductIds.includes(product.id)

              return (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-2 rounded-lg border px-3 py-2.5"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{product.itemName}</p>
                    <p className="truncate text-xs text-muted-foreground">
                      {product.itemId} · {product.vendorItemId}
                    </p>
                  </div>
                  <Checkbox
                    checked={checked}
                    onCheckedChange={(checkedState) => onToggleProduct(product.id, checkedState === true)}
                  />
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}

export { ProductSelectionSection }
