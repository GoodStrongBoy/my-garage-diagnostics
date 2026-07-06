import { Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { SearchProvider } from './context/SearchContext'
import { HomePage } from './pages/HomePage'
import { CorvettePage } from './pages/CorvettePage'
import { F250Page } from './pages/F250Page'
import { MaintenancePage } from './pages/MaintenancePage'

export default function App() {
  return (
    <SearchProvider>
      <Routes>
        <Route element={<AppShell />}>
          <Route index element={<HomePage />} />
          <Route path="corvette" element={<CorvettePage />} />
          <Route path="corvette/:diagramId" element={<CorvettePage />} />
          <Route path="f250" element={<F250Page />} />
          <Route path="f250/:diagramId" element={<F250Page />} />
          <Route path="maintenance" element={<MaintenancePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </SearchProvider>
  )
}