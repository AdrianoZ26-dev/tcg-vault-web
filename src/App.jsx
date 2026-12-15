import { Route, Routes } from 'react-router-dom'
import { Toaster } from 'sonner'
import Layout from './components/Layout.jsx'
import RequireAuth from './components/RequireAuth.jsx'
import Cards from './pages/Cards.jsx'
import Dashboard from './pages/Dashboard.jsx'
import ExpansionDetail from './pages/ExpansionDetail.jsx'
import Expansions from './pages/Expansions.jsx'
import Import from './pages/Import.jsx'
import Login from './pages/Login.jsx'
import NotFound from './pages/NotFound.jsx'
import Profile from './pages/Profile.jsx'
import Users from './pages/Users.jsx'

export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="expansiones" element={<Expansions />} />
          <Route path="expansiones/:id" element={<ExpansionDetail />} />
          <Route path="cartas" element={<Cards />} />
          <Route path="importar" element={<RequireAuth><Import /></RequireAuth>} />
          <Route path="perfil" element={<RequireAuth><Profile /></RequireAuth>} />
          <Route path="usuarios" element={<RequireAuth admin><Users /></RequireAuth>} />
          <Route path="entrar" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
      <Toaster position="bottom-right" richColors toastOptions={{ style: { fontFamily: 'inherit' } }} />
    </>
  )
}
