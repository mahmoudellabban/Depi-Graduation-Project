import { MenuOutlined, ShoppingCartOutlined, UserOutlined } from '@ant-design/icons'
import { Button, Drawer, Menu, Space, Typography } from 'antd'
import { useMemo, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAppDispatch } from '@/core/store/hooks'
import { logout } from '@/core/store/slices/authSlice'
import { ROUTES } from '@/shared/constants/routes'
import { useAuth } from '@/shared/hooks/useAuth'

const { Text } = Typography

export function ClientNavbar() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { isAuthenticated, isStaff, user } = useAuth()
  const [open, setOpen] = useState(false)

  const items = useMemo(
    () => [
      { key: ROUTES.home, label: <NavLink to={ROUTES.home}>Home</NavLink> },
      { key: ROUTES.products, label: <NavLink to={ROUTES.products}>Products</NavLink> },
      { key: ROUTES.quiz, label: <NavLink to={ROUTES.quiz}>Skin quiz</NavLink> },
      ...(isAuthenticated
        ? [
            { key: ROUTES.cart, label: <NavLink to={ROUTES.cart}>Cart</NavLink> },
            { key: ROUTES.profile, label: <NavLink to={ROUTES.profile}>Profile</NavLink> },
          ]
        : []),
      ...(isStaff
        ? [{ key: ROUTES.admin.dashboard, label: <NavLink to={ROUTES.admin.dashboard}>Admin</NavLink> }]
        : []),
    ],
    [isAuthenticated, isStaff],
  )

  return (
    <div className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to={ROUTES.home} className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-violet-600" />
          <div className="leading-tight">
            <div className="text-sm font-semibold text-zinc-900">Lumiere</div>
            <div className="text-xs text-zinc-500">Skincare, simplified</div>
          </div>
        </Link>

        <div className="hidden min-w-0 flex-1 md:block">
          <Menu mode="horizontal" items={items} className="border-0 bg-transparent" />
        </div>
        <Button
          type="text"
          className="md:hidden"
          icon={<MenuOutlined />}
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        />

        <Space size="middle" align="center">
          {isAuthenticated ? (
            <>
              <Button type="text" icon={<ShoppingCartOutlined />} onClick={() => navigate(ROUTES.cart)} />
              <Text type="secondary" className="hidden sm:inline max-w-[180px] truncate">
                {user?.email}
              </Text>
              <Button
                icon={<UserOutlined />}
                onClick={() => {
                  dispatch(logout())
                  navigate(ROUTES.home)
                }}
              >
                Log out
              </Button>
            </>
          ) : (
            <Button type="primary" onClick={() => navigate(ROUTES.login)}>
              Sign in
            </Button>
          )}
        </Space>
      </div>

      <Drawer title="Menu" placement="right" onClose={() => setOpen(false)} open={open}>
        <Menu mode="vertical" items={items} className="border-0" onClick={() => setOpen(false)} />
      </Drawer>
    </div>
  )
}
