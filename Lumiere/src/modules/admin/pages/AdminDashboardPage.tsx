import { Alert, Card, Col, List, Row, Statistic, Typography } from 'antd'
import { useAdminDashboardQuery } from '@/shared/hooks/useAdminDashboard'

const { Title, Paragraph, Text } = Typography

export function AdminDashboardPage() {
  const query = useAdminDashboardQuery()

  if (query.isError) {
    return (
      <Alert
        type="error"
        showIcon
        message="Dashboard analytics failed to load"
        description="Confirm your admin token can access `GET /api/dashboard/admin`."
      />
    )
  }

  const data = query.data

  return (
    <div className="space-y-6">
      <div>
        <Title level={3} className="!mb-2">
          Dashboard
        </Title>
        <Paragraph type="secondary" className="!mb-0">
          Aggregated analytics: revenue, order totals, low stock alerts, and top products.
        </Paragraph>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card loading={query.isLoading}>
            <Statistic title="Revenue" value={data?.revenue ?? 0} precision={2} prefix="$" />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card loading={query.isLoading}>
            <Statistic title="Orders (total)" value={data?.ordersTotal ?? 0} />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card title="Low stock alerts" loading={query.isLoading}>
            <List
              size="small"
              dataSource={data?.lowStockAlerts ?? []}
              locale={{ emptyText: 'No alerts' }}
              renderItem={(item) => (
                <List.Item>
                  <Text>
                    {item.name} — <Text type="danger">{item.stock}</Text>
                  </Text>
                </List.Item>
              )}
            />
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card title="Top products" loading={query.isLoading}>
            <List
              size="small"
              dataSource={data?.topProducts ?? []}
              locale={{ emptyText: 'No data' }}
              renderItem={(item) => (
                <List.Item>
                  <Text>
                    {item.name} — <Text type="secondary">{item.unitsSold} sold</Text>
                  </Text>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
