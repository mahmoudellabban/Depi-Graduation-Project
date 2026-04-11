import { ShoppingCartOutlined } from '@ant-design/icons'
import { App, Button, Descriptions, Divider, Select, Space, Spin, Typography } from 'antd'
import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useAppDispatch } from '@/core/store/hooks'
import { upsertLine } from '@/core/store/slices/cartSlice'
import { ROUTES } from '@/shared/constants/routes'
import { useProductQuery } from '@/shared/hooks/useProducts'
import { useSimilarProductsQuery } from '@/shared/hooks/useRecommendations'

const { Title, Paragraph, Text } = Typography

export function ProductDetailPage() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { message } = App.useApp()

  const query = useProductQuery(productId)
  const similarQuery = useSimilarProductsQuery(productId)

  const variants = query.data?.variants
  const [variantId, setVariantId] = useState<string | undefined>(undefined)

  useEffect(() => {
    if (variantId) return
    const first = variants?.[0]?.id
    if (first) setVariantId(first)
  }, [variantId, variants])

  const variantList = variants ?? []

  const selectedVariant = useMemo(
    () => variantList.find((v) => v.id === variantId) ?? variantList[0],
    [variantList, variantId],
  )

  const addToCart = () => {
    if (!query.data) return

    if (!selectedVariant) {
      message.warning('This product has no purchasable variant yet')
      return
    }

    dispatch(
      upsertLine({
        variantId: selectedVariant.id,
        productId: query.data.id,
        name: query.data.name,
        variantLabel: selectedVariant.name,
        quantity: 1,
        unitPrice: selectedVariant.price,
        currency: selectedVariant.currency ?? 'USD',
        imageUrl: query.data.images?.[0],
      }),
    )

    message.success('Added to cart')
    navigate(ROUTES.cart)
  }

  if (query.isLoading) return <Text type="secondary">Loading…</Text>
  if (query.isError || !query.data) {
    return (
      <div className="space-y-3">
        <Title level={4}>Product not available</Title>
        <Paragraph type="secondary">This is usually a missing route or an unknown id.</Paragraph>
        <Button onClick={() => navigate(ROUTES.products)}>Back to products</Button>
      </div>
    )
  }

  const product = query.data

  return (
    <div className="space-y-6">
      <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-3xl border border-zinc-200 bg-white">
          {product.images?.[0] ? (
            <img src={product.images[0]} alt="" className="h-[420px] w-full object-cover" />
          ) : (
            <div className="flex h-[420px] items-center justify-center text-zinc-400">No image</div>
          )}
        </div>

        <div>
          <Title level={3} className="!mb-2">
            {product.name}
          </Title>
          <Paragraph className="!mb-6 text-zinc-600">{product.description ?? 'No description yet.'}</Paragraph>

          <Space direction="vertical" size="middle" className="w-full">
            {variantList.length ? (
              <div>
                <div className="mb-2 text-sm font-medium text-zinc-800">Variant</div>
                <Select
                  className="w-full"
                  value={selectedVariant?.id}
                  options={variantList.map((v) => ({
                    label: `${v.name ?? 'Variant'} — $${v.price.toFixed(2)} (${v.stock} in stock)`,
                    value: v.id,
                  }))}
                  onChange={(v) => setVariantId(v)}
                />
              </div>
            ) : (
              <Text type="secondary">No variants returned for this product yet.</Text>
            )}

            <Button type="primary" size="large" icon={<ShoppingCartOutlined />} onClick={addToCart}>
              Add to cart
            </Button>
          </Space>

          <Divider />

          <Descriptions size="small" column={1} bordered>
            <Descriptions.Item label="Category">{product.categoryName ?? '—'}</Descriptions.Item>
            <Descriptions.Item label="Average rating">
              {typeof product.avgRating === 'number' ? product.avgRating.toFixed(1) : '—'}
            </Descriptions.Item>
          </Descriptions>
        </div>
      </div>

      <Divider />

      <div>
        <Title level={4} className="!mb-2">
          Similar products
        </Title>
        <Paragraph type="secondary" className="!mb-4">
          Picks based on ingredient overlap with this product.
        </Paragraph>
        {similarQuery.isLoading ? (
          <Spin />
        ) : similarQuery.isError ? (
          <Text type="secondary">Could not load similar products.</Text>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {(similarQuery.data ?? []).map((p) => (
              <li key={p.id} className="rounded-xl border border-zinc-200 bg-white p-4">
                <Link className="font-medium text-zinc-900 hover:text-violet-700" to={ROUTES.productDetail(p.id)}>
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
