import { http } from '@/core/config/axios'
import type {
  AdminRegisterRequest,
  AuthUser,
  CustomerRegisterRequest,
  LoginRequest,
  LoginResponse,
} from '@/shared/types/auth.types'

export const authService = {
  async registerCustomer(body: CustomerRegisterRequest): Promise<LoginResponse> {
    const { data } = await http.post<LoginResponse>('/auth/register', body)
    return data
  },

  async registerAdmin(body: AdminRegisterRequest): Promise<LoginResponse> {
    const { data } = await http.post<LoginResponse>('/auth/admin/register', body)
    return data
  },

  async loginCustomer(body: LoginRequest): Promise<LoginResponse> {
    const { data } = await http.post<LoginResponse>('/auth/login', body)
    return data
  },

  /** Admin or Product Manager */
  async loginStaff(body: LoginRequest): Promise<LoginResponse> {
    const { data } = await http.post<LoginResponse>('/admin/login', body)
    return data
  },

  async me(): Promise<AuthUser> {
    const { data } = await http.get<AuthUser>('/auth/me')
    return data
  },
}
