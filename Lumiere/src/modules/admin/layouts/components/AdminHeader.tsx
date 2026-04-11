import { HomeOutlined, LogoutOutlined } from '@ant-design/icons'
import { Button, Space, Typography } from 'antd'
import { useNavigate } from 'react-router-dom'
import { useAppDispatch } from '@/core/store/hooks'
import { logout } from '@/core/store/slices/authSlice'
import { ROUTES } from '@/shared/constants/routes'
import { useAuth } from '@/shared/hooks/useAuth'

const { Text } = Typography

export function AdminHeader() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const { user } = useAuth()

  return (
    <div className="flex items-center justify-between border-b border-zinc-200 bg-white px-4 py-3">
      <Text type="secondary">Signed in as {user?.email}</Text>
      <Space>
        <Button icon={<HomeOutlined />} onClick={() => navigate(ROUTES.home)}>
          Storefront
        </Button>
        <Button
          danger
          type="default"
          icon={<LogoutOutlined />}
          onClick={() => {
            dispatch(logout())
            navigate(ROUTES.login)
          }}
        >
          Log out
        </Button>
      </Space>
    </div>
  )
}
