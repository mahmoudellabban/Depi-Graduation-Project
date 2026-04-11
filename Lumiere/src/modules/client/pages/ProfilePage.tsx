import { Alert, Descriptions, Divider, List, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'
import { useAuth } from '@/shared/hooks/useAuth'
import { useRecommendationsQuery } from '@/shared/hooks/useRecommendations'

const { Title, Paragraph, Text } = Typography

export function ProfilePage() {
  const { user } = useAuth()
  const recs = useRecommendationsQuery()

  return (
    <div className="space-y-6">
      <div>
        <Title level={3} className="!mb-2">
          Profile
        </Title>
        <Paragraph type="secondary" className="!mb-0">
          Customer dashboard hook: show loyalty points, recent orders, and cart summary once endpoints exist.
        </Paragraph>
      </div>

      <Descriptions bordered size="small" column={1} title="Account">
        <Descriptions.Item label="Email">{user?.email}</Descriptions.Item>
        <Descriptions.Item label="Role">{user?.role}</Descriptions.Item>
      </Descriptions>

      <Divider />

      <div>
        <Title level={4} className="!mb-3">
          Recommendations
        </Title>

        {recs.isError ? (
          <Alert
            type="warning"
            showIcon
            message="Could not load recommendations"
            description="This endpoint may require completing the quiz first."
          />
        ) : null}

        <List
          loading={recs.isLoading}
          dataSource={recs.data ?? []}
          locale={{ emptyText: 'No recommendations yet.' }}
          renderItem={(p) => (
            <List.Item>
              <List.Item.Meta
                title={
                  <Link className="text-zinc-900 hover:text-violet-700" to={ROUTES.productDetail(p.id)}>
                    {p.name}
                  </Link>
                }
                description={<Text type="secondary">{p.categoryName ?? 'Product'}</Text>}
              />
            </List.Item>
          )}
        />
      </div>
    </div>
  )
}
