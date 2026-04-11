export const ROUTES = {
  home: '/',
  login: '/login',
  products: '/products',
  productDetail: (productId: string) => `/products/${productId}` as const,
  cart: '/cart',
  quiz: '/quiz',
  profile: '/profile',
  admin: {
    root: '/admin',
    dashboard: '/admin/dashboard',
    products: '/admin/products',
    orders: '/admin/orders',
  },
} as const
