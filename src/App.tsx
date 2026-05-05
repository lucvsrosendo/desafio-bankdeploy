import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { RequireAuth } from './components/RequireAuth'
import { ensureSessionStorage } from './services/storage/sessionStorage'
import Conta from './pages/Conta'
import ContaInfo from './pages/ContaInfo'
import Home from './pages/Home'

ensureSessionStorage()

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route element={<RequireAuth />}>
          <Route path="/conta/:id" element={<Conta />} />
          <Route path="/conta/:id/info" element={<ContaInfo />} />
        </Route>
      </Route>
    </Routes>
  )
}
