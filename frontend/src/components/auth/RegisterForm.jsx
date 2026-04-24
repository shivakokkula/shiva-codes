import { useForm } from 'react-hook-form';

export function RegisterForm({ onSubmit, loading }) {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({ defaultValues: { fullName: '', email: '', password: '', selfie: null } });

  return (
    <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
      <input className="w-full rounded-lg border px-3 py-2" placeholder="Full name" {...register('fullName', { required: 'Full name required' })} />
      {errors.fullName && <p className="text-xs text-red-600">{errors.fullName.message}</p>}

      <input className="w-full rounded-lg border px-3 py-2" placeholder="Email" {...register('email', { required: 'Email required' })} />
      {errors.email && <p className="text-xs text-red-600">{errors.email.message}</p>}

      <input type="password" className="w-full rounded-lg border px-3 py-2" placeholder="Password" {...register('password', { required: 'Password required', minLength: 8 })} />
      {errors.password && <p className="text-xs text-red-600">Password must be at least 8 characters</p>}

      <input type="file" accept="image/*" {...register('selfie', { required: 'Selfie is required' })} />
      {errors.selfie && <p className="text-xs text-red-600">{errors.selfie.message}</p>}

      <button disabled={loading} className="w-full rounded-lg bg-brand-600 px-4 py-2 font-medium text-white disabled:opacity-60">
        {loading ? 'Creating account...' : 'Create Account'}
      </button>
    </form>
  );
}
