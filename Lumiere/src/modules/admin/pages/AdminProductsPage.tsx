import { Button, Space, Table, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Input } from '@/shared/components'
import { ROUTES } from '@/shared/constants/routes'
import { useAdminProductsQuery } from '@/shared/hooks/useAdminProducts'
import type { Product } from '@/shared/types/product.types'

const { Title, Paragraph, Text } = Typography

export function AdminProductsPage() {
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 10

  const query = useAdminProductsQuery({ page, pageSize, search: search.trim() || undefined })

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
        title: 'Variants',
        key: 'variants',
        width: 120,
        render: (_, record) => <Text type="secondary">{(record.variants ?? []).length}</Text>,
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
          Skeleton for admin CRUD + variant stock management. Hook this table to your admin product endpoints.
        </Paragraph>
      </div>

      <Space wrap className="w-full justify-between">
        <Space wrap>
          <Input
            allowClear
            placeholder="Search"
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
        <Button onClick={() => void query.refetch()}>Refresh</Button>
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
      />
    </div>
  )
}
