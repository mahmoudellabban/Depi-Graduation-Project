import { http } from '@/core/config/axios'
import type { Address, CreateAddressRequest, UpdateAddressRequest } from '@/shared/types/address.types'

export const addressService = {
  async list(): Promise<Address[]> {
    const { data } = await http.get<Address[]>('/addresses')
    return data
  },

  async create(body: CreateAddressRequest): Promise<Address> {
    const { data } = await http.post<Address>('/addresses', body)
    return data
  },

  async update(addressId: string, body: UpdateAddressRequest): Promise<Address> {
    const { data } = await http.put<Address>(`/addresses/${addressId}`, body)
    return data
  },

  async remove(addressId: string): Promise<void> {
    await http.delete(`/addresses/${addressId}`)
  },
}
