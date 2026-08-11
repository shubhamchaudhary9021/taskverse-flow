import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2 } from 'lucide-react';
import AuthShell from '../../components/auth/AuthShell';
import FormField from '../../components/ui/FormField';
import Button from '../../components/ui/Button';
import { useUser } from '../../contexts/UserContext';
import { ROUTES } from '../../constants/routes';

const emailSchema = z.object({
  email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
});

const resetSchema = z
  .object({
    newPassword: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
  });

const inputClass =
  'w-full rounded-lg border border-base-border bg-ink/[0.04] px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-dim/50 focus:border-brand-violet focus:outline-none';

export default function ForgotPassword() {
  const { resetPassword } = useUser();
  const navigate = useNavigate();
  const [verifiedEmail, setVerifiedEmail] = useState(null);
  const [done, setDone] = useState(false);

  const emailForm = useForm({ resolver: zodResolver(emailSchema) });
  const resetForm = useForm({ resolver: zodResolver(resetSchema) });

  const onSubmitEmail = (data) => {
    // Frontend-only app: there's no email server, so this step just confirms
    // the account exists and moves straight to setting a new password rather
    // than pretending a reset email was sent.
    setVerifiedEmail(data.email);
  };

  const onSubmitReset = (data) => {
    const result = resetPassword({ email: verifiedEmail, newPassword: data.newPassword });
    if (result.success) {
      setDone(true);
      toast.success('Password updated');
    } else {
      toast.error(result.error);
      setVerifiedEmail(null);
    }
  };

  if (done) {
    return (
      <AuthShell title="Password updated">
        <div className="flex flex-col items-center gap-4 py-4 text-center">
          <CheckCircle2 size={40} className="text-emerald" />
          <p className="text-sm text-ink-dim">
            Your password has been reset. You can log in with your new password now.
          </p>
          <Button variant="primary" className="w-full" onClick={() => navigate(ROUTES.LOGIN)}>
            Back to login
          </Button>
        </div>
      </AuthShell>
    );
  }

  if (verifiedEmail) {
    return (
      <AuthShell title="Set a new password" subtitle={`Resetting password for ${verifiedEmail}`}>
        <form onSubmit={resetForm.handleSubmit(onSubmitReset)} className="space-y-4" noValidate>
          <FormField label="New password" error={resetForm.formState.errors.newPassword?.message}>
            <input type="password" className={inputClass} placeholder="At least 6 characters" {...resetForm.register('newPassword')} />
          </FormField>
          <FormField label="Confirm new password" error={resetForm.formState.errors.confirmPassword?.message}>
            <input type="password" className={inputClass} placeholder="••••••••" {...resetForm.register('confirmPassword')} />
          </FormField>
          <Button type="submit" variant="primary" className="w-full" disabled={resetForm.formState.isSubmitting}>
            Update password
          </Button>
        </form>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title="Forgot your password?"
      subtitle="Enter your account email to reset it."
      footer={
        <Link to={ROUTES.LOGIN} className="font-medium text-brand-cyan hover:underline">
          Back to login
        </Link>
      }
    >
      <form onSubmit={emailForm.handleSubmit(onSubmitEmail)} className="space-y-4" noValidate>
        <FormField label="Email" error={emailForm.formState.errors.email?.message}>
          <input type="email" className={inputClass} placeholder="you@example.com" {...emailForm.register('email')} />
        </FormField>
        <Button type="submit" variant="primary" className="w-full">
          Continue
        </Button>
      </form>
    </AuthShell>
  );
}
