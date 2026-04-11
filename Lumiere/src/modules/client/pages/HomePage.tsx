import { ArrowRightOutlined } from '@ant-design/icons'
import { Col, Row, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { Card } from '@/shared/components'
import { ROUTES } from '@/shared/constants/routes'

const { Title, Paragraph } = Typography

export function HomePage() {
  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-zinc-200 bg-gradient-to-br from-violet-50 via-white to-zinc-50 p-8 md:p-12">
        <Title level={2} className="!mb-3">
          Skincare that fits your routine
        </Title>
        <Paragraph className="!mb-6 max-w-2xl text-base text-zinc-600">
          This client shell is wired for products, cart state, quizzes, and profile flows. Connect your API
          base URL via environment variables and start iterating feature-by-feature.
        </Paragraph>
        <div className="flex flex-wrap gap-3">
          <Link
            to={ROUTES.products}
            className="inline-flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
          >
            Browse products <ArrowRightOutlined />
          </Link>
          <Link
            to={ROUTES.quiz}
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-2 text-sm font-semibold text-zinc-900 hover:border-violet-300"
          >
            Take the skin quiz
          </Link>
        </div>
      </div>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <Card title="Catalog" className="h-full">
            <Paragraph type="secondary" className="!mb-4">
              Product listing uses React Query + a normalization-friendly service layer.
            </Paragraph>
            <Link className="text-violet-700 hover:underline" to={ROUTES.products}>
              Go to products
            </Link>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card title="Cart & checkout" className="h-full">
            <Paragraph type="secondary" className="!mb-4">
              Cart lines live in Redux for instant UX; sync to the server when endpoints are ready.
            </Paragraph>
            <Link className="text-violet-700 hover:underline" to={ROUTES.cart}>
              Open cart
            </Link>
          </Card>
        </Col>
        <Col xs={24} md={8}>
          <Card title="Admin" className="h-full">
            <Paragraph type="secondary" className="!mb-4">
              Staff roles route to the dashboard automatically after sign-in.
            </Paragraph>
            <Link className="text-violet-700 hover:underline" to={ROUTES.admin.dashboard}>
              Admin dashboard
            </Link>
          </Card>
        </Col>
      </Row>
    </div>
  )
}
