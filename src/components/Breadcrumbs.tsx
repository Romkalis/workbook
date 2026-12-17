'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useUi } from '@/store/ui';
import { findPlace, slugFromPath } from '@/lib/place';
import type { NavStage } from '@/lib/types';
import styles from './Breadcrumbs.module.css';

/** Хлебные крошки в шапке: этап → урок → раздел → подтема, которая сейчас на экране. */
export function Breadcrumbs({ nav }: { nav: NavStage[] }) {
  const slug = slugFromPath(usePathname() ?? '');
  const activeId = useUi((s) => s.activeId);
  const { stage, lesson, section, subtopic } = findPlace(nav, slug, activeId);

  if (!stage || !lesson) return <div className={styles.crumbs} />;

  const path = `/lessons/${lesson.slug}`;
  const crumbs = [
    { href: `/#${stage.key}`, title: stage.title },
    { href: path, title: lesson.title },
    ...[section, subtopic].flatMap((p) => (p ? [{ href: `${path}#${p.id}`, title: p.title }] : [])),
  ];

  return (
    <nav className={styles.crumbs} aria-label="Хлебные крошки">
      <ol className={styles.list}>
        {crumbs.map(({ href, title }, i) => (
          <li key={href} className={styles.item}>
            <Link
              href={href}
              className={styles.link}
              title={title}
              aria-current={i === crumbs.length - 1 ? 'location' : undefined}
            >
              {title}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
