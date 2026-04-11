import { http } from '@/core/config/axios'
import type { SkinProfile, UpdateSkinProfileRequest } from '@/shared/types/profile.types'

export const profileService = {
  async getProfile(): Promise<SkinProfile> {
    const { data } = await http.get<SkinProfile>('/profile')
    return data
  },

  async updateSkinProfile(body: UpdateSkinProfileRequest): Promise<SkinProfile> {
    const { data } = await http.put<SkinProfile>('/profile/skin', body)
    return data
  },
}
