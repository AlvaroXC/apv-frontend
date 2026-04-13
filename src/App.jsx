import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router-dom'

import { AuthLayout } from './layout/AuthLayout'
import { Login } from './pages/Login'
import { ConfirmAccount } from './pages/ConfirmAccount'
import { Register } from './pages/Register'
import { ForgotPassword } from './pages/ForgotPassword'
import {NewPassword} from './pages/NewPassword'
import { AuthProvider } from './context/AuthProvider'
import { PatientsProvider } from './context/PatientsProvider'
import AdminLayout from './layout/AdminLayout'
import PatientsManagement from './pages/PatientsManagement'
import ChangePassword from './pages/ChangePassword'
import EditProfile from './pages/EditProfile'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <PatientsProvider>
          <Routes>
            <Route path='/' element={<AuthLayout/>}>
              <Route index element={<Login/>}/>
              <Route path='registrar' element={<Register/>}/>
              <Route path='olvide-password' element={<ForgotPassword/>}/>
              <Route path='olvide-password/:token' element={<NewPassword/>}/>
              <Route path='confirmar-cuenta/:token' element={<ConfirmAccount/>}/>
            </Route>

            <Route path='/admin/' element={<AdminLayout/>}>
              <Route index element={<PatientsManagement/>}/>
              <Route path='perfil' element={<EditProfile/>}/>
              <Route path='cambiar-password' element={<ChangePassword/>}/>
            </Route>

          </Routes>
        </PatientsProvider>
      </AuthProvider> 
    </BrowserRouter>
  )
}

export default App
