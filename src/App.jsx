import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import DealRegistration from './pages/DealRegistration'
import DemoRegistration from './pages/DemoRegistration'
import PocRegistration from './pages/PocRegistration'
import ResourcePage from './pages/ResourcePage'
import Admin from './pages/Admin'

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter basename="/new-path">
        <Routes>
          <Route path="/"                   element={<Navigate to="/login" replace />} />
          <Route path="/login"              element={<Login />} />
          <Route path="/dashboard"          element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/deal-registration"  element={<ProtectedRoute><DealRegistration /></ProtectedRoute>} />
          <Route path="/demo-registration"  element={<ProtectedRoute><DemoRegistration /></ProtectedRoute>} />
          <Route path="/poc-registration"   element={<ProtectedRoute><PocRegistration /></ProtectedRoute>} />
          <Route path="/data-sheet"         element={<ProtectedRoute><ResourcePage title="Data Sheet" /></ProtectedRoute>} />
          <Route path="/white-paper"        element={<ProtectedRoute><ResourcePage title="White Paper" /></ProtectedRoute>} />
          <Route path="/certificates"       element={<ProtectedRoute><ResourcePage title="Certificates" /></ProtectedRoute>} />
          <Route path="/training-videos"    element={<ProtectedRoute><ResourcePage title="Training Videos" /></ProtectedRoute>} />
          <Route path="/partner-program"    element={<ProtectedRoute><ResourcePage title="Partner Program" /></ProtectedRoute>} />
          <Route path="/comparison"         element={<ProtectedRoute><ResourcePage title="Comparison" /></ProtectedRoute>} />
          <Route path="/price-list"         element={<ProtectedRoute><ResourcePage title="Price List" /></ProtectedRoute>} />
          <Route path="/admin"              element={<ProtectedRoute><Admin /></ProtectedRoute>} />
          <Route path="*"                   element={<Navigate to="/login" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
