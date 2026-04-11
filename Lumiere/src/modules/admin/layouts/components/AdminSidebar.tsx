import {
  DashboardOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ShoppingCartOutlined,
  SkinOutlined,
} from '@ant-design/icons'
import { Button, Layout, Menu, Typography } from 'antd'
import { useMemo } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '@/core/store/hooks'
import { toggleAdminSidebar } from '@/core/store/slices/uiSlice'
import { ROUTES } from '@/shared/constants/routes'

const { Sider } = Layout
const { Text } = Typography

export function AdminSidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const collapsed = useAppSelector((s) => s.ui.adminSidebarCollapsed)

  const items = useMemo(
    () => [
      { key: ROUTES.admin.dashboard, icon: <DashboardOutlined />, label: 'Dashboard' },
      { key: ROUTES.admin.products, icon: <SkinOutlined />, label: 'Products' },
      { key: ROUTES.admin.orders, icon: <ShoppingCartOutlined />, label: 'Orders' },
    ],
    [],
  )

  return (
    <Sider
      width={240}
      collapsedWidth={72}
      collapsed={collapsed}
      className="border-r border-zinc-200 bg-white"
    >
      <div className="flex items-center justify-between px-3 py-3">
        {!collapsed ? <Text strong>Lumiere Admin</Text> : <div className="h-6 w-6 rounded-md bg-violet-600" />}
        <Button
          type="text"
          size="small"
          onClick={() => dispatch(toggleAdminSidebar())}
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        />
      </div>
      <Menu
        mode="inline"
        selectedKeys={[location.pathname]}
        items={items}
        onClick={(info) => navigate(String(info.key))}
        className="border-0"
      />
    </Sider>
  )
}
