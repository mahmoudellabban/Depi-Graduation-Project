import { Card, Typography } from 'antd'
import { LoginForm } from '@/modules/client/features/auth/LoginForm'

const { Title, Paragraph } = Typography

export function LoginPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-220px)] max-w-6xl items-center justify-center px-4 py-10">
      <Card className="w-full max-w-xl shadow-sm">
        <div className="mb-6">
          <Title level={3} className="!mb-2">
            Sign in
          </Title>
          <Paragraph type="secondary" className="!mb-0">
            Use your customer account for the storefront, or an admin / product manager account for the
            dashboard.
          </Paragraph>
        </div>
        <LoginForm />
      </Card>
    </div>
  )
}
