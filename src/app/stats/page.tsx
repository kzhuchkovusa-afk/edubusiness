import type { Metadata } from 'next';
import Container from '@/components/shared/Container';
import StatsBoard from '@/components/stats/StatsBoard';

export const metadata: Metadata = {
  title: 'Статистика сайта',
  robots: { index: false, follow: false },
};

export default function StatsPage() {
  return (
    <Container className="py-16 sm:py-20">
      <div lang="ru" className="mx-auto max-w-4xl">
        <h1 className="text-3xl font-bold sm:text-4xl">Статистика сайта</h1>
        <StatsBoard />
      </div>
    </Container>
  );
}
