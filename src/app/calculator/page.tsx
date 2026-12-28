import type { Metadata } from 'next';
import Link from 'next/link';
import BusinessCalculator from '@/components/home/BusinessCalculator';
import Button from '@/components/shared/Button';
import Container from '@/components/shared/Container';

export const metadata: Metadata = {
  title: 'Coding Class Profit Calculator for Afterschool Centers',
  description:
    'Free calculator. Enter your price, group size, teacher rate, and rent to see what a coding class can earn your center each month.',
  alternates: { canonical: '/calculator' },
};

export default function CalculatorPage() {
  return (
    <Container className="py-16 sm:py-20">
      <h1 className="max-w-3xl text-4xl font-bold sm:text-5xl">
        Coding class profit calculator
      </h1>
      <p className="mb-10 mt-4 max-w-2xl text-lg text-text-muted">
        What would a coding class earn your center? Put in your own numbers. Free,
        no email needed.
      </p>
      <BusinessCalculator />
      <div className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">How the math works</h2>
        <p className="mt-4 text-[17px] text-text-muted">
          Monthly profit = tuition − teacher pay − rent − the $40 curriculum
          license. Each group meets once a week for 1.5 hours, so we count 6 hours a
          month per group. If you already pay rent for the room, set rent to $0.
        </p>
        <p className="mt-4 text-[17px] text-text-muted">
          Example: 6 students at $150 bring in $900. A teacher at $25/hour costs
          $150. Rent at $20/hour costs $120. The license is $40. That leaves $590 a
          month from one group.
        </p>
        <p className="mt-4 text-[17px] text-text-muted">
          This is an estimate. It does not include taxes, equipment, or advertising.
          See also:{' '}
          <Link
            href="/guides/coding-curriculum-cost"
            className="text-cyan hover:underline"
          >
            what a coding curriculum costs
          </Link>
          .
        </p>
        <div className="mt-8">
          <Button href="/contact?demo=true" variant="gradient">
            Get a Free Demo Lesson
          </Button>
        </div>
      </div>
    </Container>
  );
}
