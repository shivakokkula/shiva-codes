import { Toaster } from 'react-hot-toast';
import { AuthProvider } from '../hooks/useAuth';

export function Providers({ children }) {
  return (
    <AuthProvider>
      <Toaster position="top-right" />
      {children}
    </AuthProvider>
  );
}
