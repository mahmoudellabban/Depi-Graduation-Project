import { LockOutlined, MailOutlined } from '@ant-design/icons'
import { App, Button, Form, Input, Segmented } from 'antd'
import { useMutation } from '@tanstack/react-query'
import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAppDispatch } from '@/core/store/hooks'
import { setCredentials } from '@/core/store/slices/authSlice'
import { ROUTES } from '@/shared/constants/routes'
import { authService } from '@/shared/services/authService'
import { USER_ROLES, type LoginRequest } from '@/shared/types/auth.types'

type LocationState = {
  from?: string
}

type LoginMode = 'customer' | 'staff'

export function LoginForm() {
  const { message } = App.useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const dispatch = useAppDispatch()
  const [mode, setMode] = useState<LoginMode>('customer')

  const from = (location.state as LocationState | null)?.from

  const loginMutation = useMutation({
    mutationFn: (values: LoginRequest) =>
      mode === 'customer' ? authService.loginCustomer(values) : authService.loginStaff(values),
    onSuccess: (data) => {
      dispatch(setCredentials({ token: data.token, user: data.user }))

      const isStaff =
        data.user.role === USER_ROLES.admin || data.user.role === USER_ROLES.productManager

      const destination =
        isStaff ? ROUTES.admin.dashboard : from && from !== ROUTES.login ? from : ROUTES.home

      message.success('Signed in')
      navigate(destination, { replace: true })
    },
    onError: (err: Error) => {
      message.error(err.message)
    },
  })

  return (
    <Form<LoginRequest>
      layout="vertical"
      requiredMark={false}
      onFinish={(values) => loginMutation.mutate(values)}
      className="max-w-md"
    >
      <Form.Item label="Account type">
        <Segmented<LoginMode>
          block
          value={mode}
          onChange={(v) => setMode(v as LoginMode)}
          options={[
            { label: 'Customer', value: 'customer' },
            { label: 'Admin / PM', value: 'staff' },
          ]}
        />
      </Form.Item>

      <Form.Item
        label="Email"
        name="email"
        rules={[
          { required: true, message: 'Please enter your email' },
          { type: 'email', message: 'Please enter a valid email' },
        ]}
      >
        <Input prefix={<MailOutlined />} placeholder="you@example.com" autoComplete="email" />
      </Form.Item>

      <Form.Item
        label="Password"
        name="password"
        rules={[{ required: true, message: 'Please enter your password' }]}
      >
        <Input.Password prefix={<LockOutlined />} placeholder="••••••••" autoComplete="current-password" />
      </Form.Item>

      <Button type="primary" htmlType="submit" block loading={loginMutation.isPending} size="large">
        Sign in
      </Button>
    </Form>
  )
}
