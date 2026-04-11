export type Address = {
  id: string
  label?: string
  fullName: string
  phone?: string
  line1: string
  line2?: string
  city: string
  state?: string
  postalCode: string
  country: string
  isDefault?: boolean
}

export type CreateAddressRequest = Omit<Address, 'id' | 'isDefault'>
export type UpdateAddressRequest = Partial<CreateAddressRequest>
