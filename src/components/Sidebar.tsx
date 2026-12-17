'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useUi } from '@/store/ui';
import { findPlace, slugFromPath } from '@/lib/place';
import { useActiveId } from '@/lib/useActiveId';
import type { NavStage } from '@/lib/types';
import { NavToggle } from './NavToggle';
import styles from './Sidebar.module.css';

/** Общее оглавление: этапы → уроки → разделы → подтемы.
    Раскрыта всегда та ветка, которая сейчас на экране. Остальные можно открыть вручную:
    ручной выбор действует, пока читатель не перешёл в другой раздел. */
export function Sidebar({ nav }: { nav: NavStage[] }) {
  const pathname = usePathname() ?? '';
  const navOpen = useUi((s) => s.navOpen);
  const setNavOpen = useUi((s) => s.setNavOpen);
  const setActiveId = useUi((s) => s.setActiveId);
  const asideRef = useRef<HTMLElement>(null);

  const currentSlug = slugFromPath(pathname);
  const currentLesson = findPlace(nav, currentSlug, '').lesson;

  const ids = useMemo(
    () => (currentLesson ? currentLesson.items.flatMap((i) => [i.id, ...i.subtopics.map((t) => t.id)]) : []),
    [currentLesson],
  );
  const activeId = useActiveId(ids);
  const place = findPlace(nav, currentSlug, activeId);

  // Раскрытое вручную привязано к месту чтения: сменился раздел — старый выбор больше не действует.
  const scope = `${pathname}#${place.section?.id ?? ''}`;
  const [manual, setManual] = useState<{ scope: string; open: Record<string, boolean> }>({ scope, open: {} });
  const overrides = manual.scope === scope ? manual.open : {};
  const isOpen = (key: string, onPath: boolean) => overrides[key] ?? onPath;
  const toggle = (key: string, open: boolean) => setManual({ scope, open: { ...overrides, [key]: !open } });

  useEffect(() => setActiveId(activeId), [activeId, setActiveId]);

  // Держим текущий пункт на виду. Крутим только само меню: scrollIntoView сдвинул бы и страницу.
  useEffect(() => {
    const aside = asideRef.current;
    const marks = aside?.querySelectorAll<HTMLElement>('[aria-current]');
    const current = marks?.[marks.length - 1];
    if (!aside || !current) return;
    const box = aside.getBoundingClientRect();
    const item = current.getBoundingClientRect();
    const margin = box.height * 0.15;
    if (item.top < box.top + margin || item.bottom > box.bottom - margin) {
      aside.scrollTop += item.top - box.top - box.height / 3;
    }
  }, [activeId, pathname, navOpen]);

  useEffect(() => {
    if (!navOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setNavOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [navOpen, setNavOpen]);

  const close = () => setNavOpen(false);

  return (
    <>
      <div className={styles.backdrop} data-open={navOpen} onClick={close} aria-hidden="true" />
      <aside ref={asideRef} id="site-nav" className={styles.sidebar} data-open={navOpen}>
        <nav aria-label="Оглавление курса">
          <Link href="/" className={styles.home} onClick={close} aria-current={pathname === '/' ? 'page' : undefined}>
            Все уроки
          </Link>
          {nav.map((stage) => {
            const stageOpen = isOpen(stage.key, stage === place.stage);
            return (
              <div key={stage.key} className={styles.stage}>
                <h2 className={styles.stageTitle}>
                  <NavToggle open={stageOpen} onToggle={() => toggle(stage.key, stageOpen)}>
                    {stage.title}
                  </NavToggle>
                </h2>
                {stageOpen && (
                  <ul className={styles.list}>
                    {stage.lessons.map((lesson) => {
                      const isCurrent = lesson === place.lesson;
                      const lessonOpen = isOpen(lesson.slug, isCurrent);
                      const path = `/lessons/${lesson.slug}`;
                      return (
                        <li key={lesson.slug}>
                          <div className={styles.row}>
                            <Link
                              href={path}
                              className={styles.lesson}
                              aria-current={isCurrent ? 'page' : undefined}
                              onClick={close}
                            >
                              {lesson.title}
                            </Link>
                            <NavToggle
                              open={lessonOpen}
                              onToggle={() => toggle(lesson.slug, lessonOpen)}
                              label={`Разделы урока «${lesson.title}»`}
                            />
                          </div>
                          {lessonOpen && (
                            <ol className={styles.sections}>
                              {lesson.items.map((item) => {
                                const isActive = isCurrent && item === place.section;
                                const key = `${lesson.slug}#${item.id}`;
                                const itemOpen = isOpen(key, isActive);
                                return (
                                  <li key={item.id}>
                                    <div className={styles.row}>
                                      <Link
                                        href={`${path}#${item.id}`}
                                        className={styles.section}
                                        aria-current={isActive ? 'location' : undefined}
                                        onClick={close}
                                      >
                                        {item.title}
                                      </Link>
                                      {item.subtopics.length > 0 && (
                                        <NavToggle
                                          open={itemOpen}
                                          onToggle={() => toggle(key, itemOpen)}
                                          label={`Подтемы раздела «${item.title}»`}
                                        />
                                      )}
                                    </div>
                                    {itemOpen && item.subtopics.length > 0 && (
                                      <ul className={styles.subtopics}>
                                        {item.subtopics.map((t) => (
                                          <li key={t.id}>
                                            <Link
                                              href={`${path}#${t.id}`}
                                              className={styles.subtopic}
                                              aria-current={isCurrent && activeId === t.id ? 'location' : undefined}
                                              onClick={close}
                                            >
                                              {t.title}
                                            </Link>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </li>
                                );
                              })}
                            </ol>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            );
          })}
          <Link
            href="/design-system"
            className={`${styles.home} ${styles.footerLink}`}
            onClick={close}
            aria-current={pathname.startsWith('/design-system') ? 'page' : undefined}
          >
            Дизайн-система
          </Link>
        </nav>
      </aside>
    </>
  );
}
