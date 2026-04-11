import { App, Button, Space, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/shared/components'
import { ROUTES } from '@/shared/constants/routes'
import { useProductsQuery } from '@/shared/hooks/useProducts'
import type { Product } from '@/shared/types/product.types'

const { Title, Paragraph, Text } = Typography

export function ProductsPage() {
  const { message } = App.useApp()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const query = useProductsQuery({ page, pageSize, search: search.trim() || undefined })

  const columns: ColumnsType<Product> = useMemo(
    () => [
      {
        title: 'Name',
        dataIndex: 'name',
        key: 'name',
        render: (value: string, record) => (
          <Link className="font-medium text-zinc-900 hover:text-violet-700" to={ROUTES.productDetail(record.id)}>
            {value}
          </Link>
        ),
      },
      {
        title: 'Category',
        dataIndex: 'categoryName',
        key: 'categoryName',
        render: (v?: string) => v ?? <Text type="secondary">—</Text>,
      },
      {
        title: 'Rating',
        dataIndex: 'avgRating',
        key: 'avgRating',
        width: 120,
        render: (v?: number) => (typeof v === 'number' ? v.toFixed(1) : '—'),
      },
      {
        title: 'From',
        key: 'from',
        width: 140,
        render: (_, record) => {
          const prices = (record.variants ?? []).map((x) => x.price).filter((x) => typeof x === 'number')
          const min = prices.length ? Math.min(...prices) : undefined
          return min !== undefined ? <Tag color="purple">${min.toFixed(2)}</Tag> : <Text type="secondary">—</Text>
        },
      },
    ],
    [],
  )

  return (
    <div className="space-y-6">
      <div>
        <Title level={3} className="!mb-2">
          Products
        </Title>
        <Paragraph type="secondary" className="!mb-0">
          Server state is managed with React Query. Adjust `productService` to match your backend response
          shape.
        </Paragraph>
      </div>

      <Space wrap className="w-full justify-between">
        <Space wrap>
          <Input
            allowClear
            placeholder="Search products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onPressEnter={() => {
              setPage(1)
              void query.refetch()
            }}
            className="w-[260px] max-w-full"
          />
          <Button
            type="primary"
            onClick={() => {
              setPage(1)
              void query.refetch()
            }}
          >
            Search
          </Button>
        </Space>
        <Button
          onClick={() => {
            void query.refetch()
            message.success('Refreshed')
          }}
        >
          Refresh
        </Button>
      </Space>

      <Table<Product>
        rowKey={(r) => r.id}
        loading={query.isLoading || query.isFetching}
        dataSource={query.data?.data ?? []}
        columns={columns}
        pagination={{
          current: page,
          pageSize,
          total: query.data?.meta?.total ?? 0,
          showSizeChanger: false,
          onChange: (p) => setPage(p),
        }}
        locale={{
          emptyText: query.isError ? 'Could not load products (API unreachable or unauthorized).' : 'No products',
        }}
      />
    </div>
  )
}
