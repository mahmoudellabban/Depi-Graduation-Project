export type SkinProfile = {
  id?: string
  userId?: string
  skinType?: string
  concerns?: string[]
  notes?: string
}

export type UpdateSkinProfileRequest = Partial<Pick<SkinProfile, 'skinType' | 'concerns' | 'notes'>>
