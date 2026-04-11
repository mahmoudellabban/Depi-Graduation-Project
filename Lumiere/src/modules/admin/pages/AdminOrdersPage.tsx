import { Button, Select, Space, Table, Tag, Typography } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import { useMemo, useState } from 'react'
import { useAdminOrdersQuery } from '@/shared/hooks/useAdminOrders'
import type { Order, OrderStatus } from '@/shared/types/order.types'

const { Title, Paragraph, Text } = Typography

const statusColors: Record<OrderStatus, string> = {
  PENDING: 'gold',
  PAID: 'blue',
  PROCESSING: 'geekblue',
  SHIPPED: 'purple',
  OUT_FOR_DELIVERY: 'cyan',
  DELIVERED: 'green',
  CANCELLED: 'red',
}

export function AdminOrdersPage() {
  const [page, setPage] = useState(1)
  const pageSize = 10
  const [status, setStatus] = useState<string | undefined>(undefined)

  const query = useAdminOrdersQuery({ page, pageSize, status })

  const columns: ColumnsType<Order> = useMemo(
    () => [
      { title: 'Order', dataIndex: 'id', key: 'id', render: (v: string) => <Text code>{v}</Text> },
      {
        title: 'Status',
        dataIndex: 'status',
        key: 'status',
        render: (v: OrderStatus) => <Tag color={statusColors[v] ?? 'default'}>{v}</Tag>,
      },
      {
        title: 'Total',
        dataIndex: 'total',
        key: 'total',
        render: (v: number, record) => `${record.currency ?? 'USD'} $${v.toFixed(2)}`,
      },
      { title: 'Created', dataIndex: 'createdAt', key: 'createdAt', width: 220 },
    ],
    [],
  )

  return (
    <div className="space-y-6">
      <div>
        <Title level={3} className="!mb-2">
          Orders
        </Title>
        <Paragraph type="secondary" className="!mb-0">
          Skeleton for filtering + pagination against `/admin/orders`.
        </Paragraph>
      </div>

      <Space wrap className="w-full justify-between">
        <Space wrap>
          <Select
            allowClear
            placeholder="Status"
            className="min-w-[200px]"
            value={status}
            onChange={(v) => {
              setStatus(v)
              setPage(1)
            }}
            options={Object.keys(statusColors).map((k) => ({ label: k, value: k }))}
          />
          <Button type="primary" onClick={() => void query.refetch()}>
            Apply
          </Button>
        </Space>
        <Button onClick={() => void query.refetch()}>Refresh</Button>
      </Space>

      <Table<Order>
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
