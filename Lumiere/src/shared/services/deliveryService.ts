import { http } from '@/core/config/axios'

/** Partner webhook endpoint — typically called server-to-server, not from the SPA. */
export const deliveryService = {
  async updateStatus(shipId: string, body: unknown): Promise<unknown> {
    const { data } = await http.put<unknown>(`/delivery/${shipId}/update`, body)
    return data
  },
}
