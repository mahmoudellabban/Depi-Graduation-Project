import { Layout } from 'antd'
import { Outlet } from 'react-router-dom'
import { ClientFooter } from '@/modules/client/layouts/components/ClientFooter'
import { ClientNavbar } from '@/modules/client/layouts/components/ClientNavbar'

const { Content } = Layout

export function ClientLayout() {
  return (
    <Layout className="min-h-screen bg-zinc-50">
      <ClientNavbar />
      <Content className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </Content>
      <ClientFooter />
    </Layout>
  )
}
