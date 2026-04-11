export const USER_ROLES = {
  customer: 'CUSTOMER',
  admin: 'ADMIN',
  productManager: 'PRODUCT_MANAGER',
} as const

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]

export type AuthUser = {
  id: string
  email: string
  name?: string
  role: UserRole
}

export type LoginRequest = {
  email: string
  password: string
}

export type LoginResponse = {
  token: string
  user: AuthUser
}

export type CustomerRegisterRequest = {
  email: string
  password: string
  name?: string
}

export type AdminRegisterRequest = {
  email: string
  password: string
  name?: string
}
