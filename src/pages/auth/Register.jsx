import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import AuthShell from '../../components/auth/AuthShell';
import FormField from '../../components/ui/FormField';
import Button from '../../components/ui/Button';
import { useUser } from '../../contexts/UserContext';
import { ROUTES } from '../../constants/routes';

const schema = z
  .object({
    name: z.string().min(2, 'Enter your full name'),
    email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const inputClass =
  'w-full rounded-lg border border-base-border bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none';

export default function Register() {
  const { register: registerUser } = useUser();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = (data) => {
    const result = registerUser(data);
    if (result.success) {
      toast.success('Account created -- welcome to TaskVerse!');
      navigate(ROUTES.DASHBOARD, { replace: true });
    } else {
      toast.error(result.error);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Free forever, no credit card required."
      footer={
        <>
          Already have an account?{' '}
          <Link to={ROUTES.LOGIN} className="font-medium text-brand-cyan hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <FormField label="Full name" error={errors.name?.message}>
          <input type="text" className={inputClass} placeholder="Ada Lovelace" {...register('name')} />
        </FormField>
        <FormField label="Email" error={errors.email?.message}>
          <input type="email" className={inputClass} placeholder="you@example.com" {...register('email')} />
        </FormField>
        <FormField label="Password" error={errors.password?.message}>
          <input type="password" className={inputClass} placeholder="At least 6 characters" {...register('password')} />
        </FormField>
        <FormField label="Confirm password" error={errors.confirmPassword?.message}>
          <input type="password" className={inputClass} placeholder="••••••••" {...register('confirmPassword')} />
        </FormField>
        <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creating account...' : 'Create account'}
        </Button>
      </form>
    </AuthShell>
  );
}
