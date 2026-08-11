import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from '../../components/auth/AuthShell';
import FormField from '../../components/ui/FormField';
import Button from '../../components/ui/Button';
import { useUser } from '../../contexts/UserContext';
import { ROUTES } from '../../constants/routes';

const schema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
  password: z.string().min(1, 'Password is required'),
});

const inputClass =
  'w-full rounded-lg border border-base-border bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none';

export default function Login() {
  const { login } = useUser();
  const navigate = useNavigate();
  const location = useLocation();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = (data) => {
    const result = login(data);
    if (result.success) {
      toast.success('Welcome back!');
      const redirectTo = location.state?.from?.pathname ?? ROUTES.DASHBOARD;
      navigate(redirectTo, { replace: true });
    } else {
      toast.error(result.error);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Log in to pick up right where you left off."
      footer={
        <>
          Don't have an account?{' '}
          <Link to={ROUTES.REGISTER} className="font-medium text-brand-cyan hover:underline">
            Sign up
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField label="Email" error={errors.email?.message}>
          <input type="email" className={inputClass} placeholder="you@example.com" {...register('email')} />
        </FormField>
        <FormField label="Password" error={errors.password?.message}>
          <input type="password" className={inputClass} placeholder="••••••••" {...register('password')} />
        </FormField>
        <div className="flex justify-end">
          <Link to={ROUTES.FORGOT_PASSWORD} className="text-xs text-ink-dim hover:text-brand-cyan">
            Forgot password?
          </Link>
        </div>
        <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Log in'}
        </Button>
      </form>
    </AuthShell>
  );
}
