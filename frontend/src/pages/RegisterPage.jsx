import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { RegisterForm } from '../components/auth/RegisterForm';
import { register } from '../services/auth.service';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onSubmit = async (values) => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('fullName', values.fullName);
      formData.append('email', values.email);
      formData.append('password', values.password);
      formData.append('selfie', values.selfie[0]);

      await register(formData);
      toast.success('Account created. Please login.');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto mt-16 max-w-md rounded-2xl bg-white p-8 shadow-card">
      <h1 className="mb-6 text-2xl font-bold">Create Account</h1>
      <RegisterForm onSubmit={onSubmit} loading={loading} />
      <p className="mt-4 text-sm text-slate-600">Already registered? <Link to="/login" className="text-brand-600">Sign in</Link></p>
    </main>
  );
}
