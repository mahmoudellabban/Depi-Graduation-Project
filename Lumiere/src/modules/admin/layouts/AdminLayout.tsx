import { Layout } from 'antd'
import { Outlet } from 'react-router-dom'
import { AdminHeader } from '@/modules/admin/layouts/components/AdminHeader'
import { AdminSidebar } from '@/modules/admin/layouts/components/AdminSidebar'

const { Content } = Layout

export function AdminLayout() {
  return (
    <Layout className="min-h-screen">
      <AdminSidebar />
      <Layout>
        <AdminHeader />
        <Content className="bg-zinc-50 p-4 md:p-6">
          <div className="mx-auto w-full max-w-6xl">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}
