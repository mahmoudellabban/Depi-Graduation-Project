import { AppProvider } from '@/core/providers/AppProvider'
import { AppRouter } from '@/core/router/AppRouter'

export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  )
}
