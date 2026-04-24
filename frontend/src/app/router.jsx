import { createBrowserRouter } from 'react-router-dom';
import LoginPage from '../pages/LoginPage';
import RegisterPage from '../pages/RegisterPage';
import DashboardPage from '../pages/DashboardPage';
import OrganizationUploadPage from '../pages/OrganizationUploadPage';
import { ProtectedRoute } from '../components/common/ProtectedRoute';

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/dashboard',
    element: (
      <ProtectedRoute>
        <DashboardPage />
      </ProtectedRoute>
    )
  },
  {
    path: '/organization/upload',
    element: (
      <ProtectedRoute>
        <OrganizationUploadPage />
      </ProtectedRoute>
    )
  },
  { path: '*', element: <LoginPage /> }
]);
