import { http } from '@/core/config/axios'

export type HealthResponse = {
  ok?: boolean
  status?: string
  database?: string
}

export const healthService = {
  async check(): Promise<HealthResponse> {
    const { data } = await http.get<HealthResponse>('/health')
    return data
  },
}
