import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './Components/Layout.jsx'
import DiscoverPage from './Pages/DiscoverPage.jsx'
import PlanPage from './Pages/PlanPage.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<DiscoverPage />} />
        <Route path="plan" element={<PlanPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
