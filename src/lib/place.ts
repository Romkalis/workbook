import type { NavItem, NavLesson, NavStage } from './types';

/** Место читателя в курсе: от этапа до подтемы. */
export interface Place {
  stage?: NavStage;
  lesson?: NavLesson;
  section?: NavItem;
  subtopic?: { id: string; title: string };
}

export function slugFromPath(pathname: string): string {
  return pathname.startsWith('/lessons/') ? pathname.split('/')[2] : '';
}

/** Находит в оглавлении урок по slug, а внутри него раздел и подтему по id заголовка. */
export function findPlace(nav: NavStage[], slug: string, activeId: string): Place {
  for (const stage of nav) {
    const lesson = stage.lessons.find((l) => l.slug === slug);
    if (!lesson) continue;
    const section = lesson.items.find((i) => i.id === activeId || i.subtopics.some((t) => t.id === activeId));
    return { stage, lesson, section, subtopic: section?.subtopics.find((t) => t.id === activeId) };
  }
  return {};
}
