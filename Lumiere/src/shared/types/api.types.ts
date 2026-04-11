export type PaginatedResponse<T> = {
  data: T[]
  meta?: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

export type ApiListParams = {
  page?: number
  pageSize?: number
  search?: string
}
