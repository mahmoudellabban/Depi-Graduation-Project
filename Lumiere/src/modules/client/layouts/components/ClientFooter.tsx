import { Divider, Typography } from 'antd'
import { Link } from 'react-router-dom'
import { ROUTES } from '@/shared/constants/routes'

const { Text } = Typography

export function ClientFooter() {
  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="text-sm font-semibold text-zinc-900">Lumiere</div>
          <Text type="secondary">A modular storefront + admin shell for your skincare backend.</Text>
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm">
          <Link className="text-zinc-700 hover:text-violet-700" to={ROUTES.products}>
            Products
          </Link>
          <Link className="text-zinc-700 hover:text-violet-700" to={ROUTES.quiz}>
            Quiz
          </Link>
          <Link className="text-zinc-700 hover:text-violet-700" to={ROUTES.login}>
            Sign in
          </Link>
        </div>
      </div>
      <Divider className="my-0" />
      <div className="mx-auto max-w-6xl px-4 py-6">
        <Text type="secondary" className="text-xs">
          © {new Date().getFullYear()} Lumiere
        </Text>
      </div>
    </footer>
  )
}
