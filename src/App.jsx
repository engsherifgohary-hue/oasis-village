import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import DashboardLayout from './components/Layout/DashboardLayout'
import Login from './components/Login'
import MemberDashboard from './components/Member/MemberDashboard'
import DigitalCard from './components/Member/DigitalCard'
import ExpenseHistory from './components/Member/ExpenseHistory'
import VisitorManager from './components/Member/VisitorManager'
import SecurityGate from './components/Security/SecurityGate'
import AdminDashboard from './components/Admin/AdminDashboard'
import MemberManagement from './components/Admin/MemberManagement'
import PaymentRegister from './components/Admin/PaymentRegister'
import Reports from './components/Admin/Reports'
import ExpenseConfig from './components/Admin/ExpenseConfig'

function App() {
  const { user, role } = useAuth()

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    )
  }

  return (
    <Routes>
      <Route path="/security" element={role === 'security' ? <SecurityGate /> : <Navigate to="/" />} />
      <Route element={<DashboardLayout />}>
        <Route path="/member" element={role === 'member' ? <MemberDashboard /> : <Navigate to="/" />} />
        <Route path="/member/card" element={<DigitalCard />} />
        <Route path="/member/expenses" element={<ExpenseHistory />} />
        <Route path="/member/visitors" element={<VisitorManager />} />
        <Route path="/admin" element={role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} />
        <Route path="*" element={<Navigate to={role === 'member' ? '/member' : role === 'admin' ? '/admin' : '/login'} />} />
        <Route path="/admin/members" element={<MemberManagement />} />
        <Route path="/admin/expenses-config" element={<ExpenseConfig />} />
<Route path="/admin/payments" element={<PaymentRegister />} />
<Route path="/admin/reports" element={<Reports />} />
      </Route>
    </Routes>
  )
}

export default App