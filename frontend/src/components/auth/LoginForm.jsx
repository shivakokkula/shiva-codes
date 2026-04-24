import { useForm } from 'react-hook-form';

export function LoginForm({ onSubmit, loading }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues: { email: '', password: '' } });

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <div>
        <label className="mb-1 block text-sm font-medium">Email</label>
        <input className="w-full rounded-lg border px-3 py-2" {...register('email', { required: 'Email required' })} />
        {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}
      </div>
      <div>
        <label className="mb-1 block text-sm font-medium">Password</label>
        <input type="password" className="w-full rounded-lg border px-3 py-2" {...register('password', { required: 'Password required' })} />
        {errors.password && <p className="text-xs text-red-600">{errors.password.message}</p>}
      </div>
      <button disabled={loading} className="w-full rounded-lg bg-brand-600 px-4 py-2 font-medium text-white disabled:opacity-60">
        {loading ? 'Signing in...' : 'Sign In'}
      </button>
    </form>
  );
}
