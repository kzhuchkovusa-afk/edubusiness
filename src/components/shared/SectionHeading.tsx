import { cn } from '@/lib/utils';

type Props = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
  /** Use h1 when this is the page's main heading. */
  as?: 'h1' | 'h2';
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  className,
  as: Tag = 'h2',
}: Props) {
  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow && (
        <div className="mb-3 text-sm font-semibold uppercase tracking-wider text-primary">
          {eyebrow}
        </div>
      )}
      <Tag className="text-3xl font-bold sm:text-4xl md:text-[40px]">{title}</Tag>
      {description && (
        <p className="mt-4 text-lg text-text-muted sm:text-xl">{description}</p>
      )}
    </div>
  );
}
