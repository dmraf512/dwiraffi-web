import { Language, LocalizedString, LocalizedList, Project } from '../types';

/**
 * Resolves a localized string safely with English fallback.
 */
export function resolveLocalized(content: LocalizedString | undefined | null, lang: Language): string {
  if (!content) return '';
  return content[lang] || content.en || '';
}

/**
 * Resolves a localized list safely with English fallback.
 */
export function resolveLocalizedList(list: LocalizedList | undefined | null, lang: Language): string[] {
  if (!list) return [];
  const selected = list[lang];
  if (Array.isArray(selected) && selected.length > 0) {
    return selected;
  }
  return list.en || [];
}

/**
 * Formats start and end dates or year ranges gracefully.
 */
export function formatTimelineSpan(
  start: string,
  end: string | null | undefined,
  presentLabel: string
): string {
  if (!start && !end) return '';
  if (!start) return end || presentLabel;
  if (start.toLowerCase() === 'present' || start.toLowerCase() === 'sekarang') {
    return presentLabel;
  }
  if (!end) return `${start} — ${presentLabel}`;
  if (start === end) return start;
  return `${start} — ${end}`;
}

/**
 * Filters project list by category or search tag.
 */
export function filterProjects(
  projects: Project[],
  activeCategory: string,
  lang: Language
): Project[] {
  if (!activeCategory || activeCategory === 'all') {
    return projects;
  }
  return projects.filter((project) => {
    const categoryName = resolveLocalized(project.category, lang).toLowerCase();
    const platform = project.platform.toLowerCase();
    const target = activeCategory.toLowerCase();
    return categoryName.includes(target) || platform.includes(target) || project.id === target;
  });
}

/**
 * Robust copy-to-clipboard function with fallback for headless/sandboxed browsers.
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  if (!text || typeof window === 'undefined') return false;
  
  if (navigator?.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback to execCommand if permission denied
    }
  }

  try {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.opacity = '0';
    textArea.style.pointerEvents = 'none';
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    const successful = document.execCommand('copy');
    document.body.removeChild(textArea);
    return successful;
  } catch {
    return false;
  }
}

