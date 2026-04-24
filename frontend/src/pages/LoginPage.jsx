import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { LoginForm } from '../components/auth/LoginForm';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      await login(values);
      toast.success('Welcome back!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto mt-16 max-w-md rounded-2xl bg-white p-8 shadow-card">
      <h1 className="mb-6 text-2xl font-bold">Sign In</h1>
      <LoginForm onSubmit={onSubmit} loading={loading} />
      <p className="mt-4 text-sm text-slate-600">No account? <Link to="/register" className="text-brand-600">Register</Link></p>
    </main>
  );
}
