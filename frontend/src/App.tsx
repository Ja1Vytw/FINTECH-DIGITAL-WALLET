import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthLayout } from './app/layouts/AuthLayout'
import { MainLayout } from './app/layouts/MainLayout'
import { LoginPage } from './app/features/auth/pages/LoginPage'
import { RegisterPage } from './app/features/auth/pages/RegisterPage'
import { HomePage } from './app/features/home/pages/HomePage'
import { PaymentsPage } from './app/features/payments/pages/PaymentsPage'
import { DashboardPage } from './app/features/dashboard/pages/DashboardPage'
import { WalletPage } from './app/features/wallet/pages/WalletPage'
import { TransactionsPage } from './app/features/transactions/pages/TransactionsPage'
import { SettingsPage } from './app/features/settings/pages/SettingsPage'
import { NotFoundPage } from './app/features/errors/pages/NotFoundPage'
import { AuthGuard } from './app/core/guards/AuthGuard'
import { ThemeProvider } from './app/core/components/ThemeProvider'
import { ToastProvider, useToast } from './app/core/context/ToastContext'
import { ToastContainer } from './app/shared/components/Toast'

function ToastHost() {
  const { toasts, removeToast } = useToast()
  return <ToastContainer toasts={toasts} onDismiss={removeToast} />
}

function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <ToastHost />
        <BrowserRouter>
          <Routes>
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
            </Route>

            <Route element={<AuthGuard><MainLayout /></AuthGuard>}>
              <Route path="/home" element={<HomePage />} />
              <Route path="/payments" element={<PaymentsPage />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/wallet" element={<WalletPage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
              <Route path="/settings" element={<SettingsPage />} />
            </Route>

            <Route path="/transfer" element={<Navigate to="/payments" replace />} />
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </ToastProvider>
    </ThemeProvider>
  )
}

export default App

