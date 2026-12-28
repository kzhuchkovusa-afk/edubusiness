import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Consent line shown under the submit button of every lead form. */
export default function PrivacyNote({ className }: { className?: string }) {
  return (
    <p className={cn('text-xs text-text-muted', className)}>
      By submitting this form, you agree to our{' '}
      <Link href="/privacy" className="underline hover:no-underline">
        Privacy Policy
      </Link>
      .
    </p>
  );
}
