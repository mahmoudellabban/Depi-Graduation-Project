import { DeleteOutlined } from '@ant-design/icons'
import { Button, List, Space, Typography } from 'antd'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/core/store/hooks'
import { removeLine, selectCartSubtotal, updateQuantity } from '@/core/store/slices/cartSlice'
import { ROUTES } from '@/shared/constants/routes'

const { Title, Text } = Typography

export function CartPage() {
  const dispatch = useAppDispatch()
  const items = useAppSelector((s) => s.cart.items)
  const subtotal = useAppSelector(selectCartSubtotal)

  const currency = useMemo(() => items[0]?.currency ?? 'USD', [items])

  if (!items.length) {
    return (
      <div className="space-y-3">
        <Title level={3} className="!mb-2">
          Your cart is empty
        </Title>
        <Text type="secondary">Browse the catalog and add a variant to see it here.</Text>
        <div>
          <Link to={ROUTES.products} className="text-violet-700 hover:underline">
            Go to products
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Title level={3} className="!mb-2">
        Cart
      </Title>

      <List
        itemLayout="horizontal"
        dataSource={items}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button
                key="remove"
                type="text"
                danger
                icon={<DeleteOutlined />}
                onClick={() => dispatch(removeLine({ variantId: item.variantId }))}
              >
                Remove
              </Button>,
            ]}
          >
            <List.Item.Meta
              title={
                <Link className="text-zinc-900 hover:text-violet-700" to={ROUTES.productDetail(item.productId)}>
                  {item.name}
                </Link>
              }
              description={
                <Space wrap className="mt-2">
                  <Text type="secondary">{item.variantLabel ?? 'Default variant'}</Text>
                  <Text>${item.unitPrice.toFixed(2)}</Text>
                  <Space>
                    <Text type="secondary">Qty</Text>
                    <Button size="small" onClick={() => dispatch(updateQuantity({ variantId: item.variantId, quantity: item.quantity - 1 }))}>
                      -
                    </Button>
                    <Text>{item.quantity}</Text>
                    <Button size="small" onClick={() => dispatch(updateQuantity({ variantId: item.variantId, quantity: item.quantity + 1 }))}>
                      +
                    </Button>
                  </Space>
                </Space>
              }
            />
          </List.Item>
        )}
      />

      <div className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white p-4">
        <Text strong>Subtotal</Text>
        <Text strong>
          {currency} ${subtotal.toFixed(2)}
        </Text>
      </div>

      <Text type="secondary">
        When you sync with the API, store the server cart item id on each line so updates use the correct
        cart item routes.
      </Text>
    </div>
  )
}
