export type CursorVariant = 'default' | 'interactive' | 'media' | 'text' | 'drag';

export interface CursorTargetState {
  variant: CursorVariant;
  label: string;
}

/**
 * Resolves the contextual state and short label for the signature custom cursor
 * based on explicit data-cursor attributes or semantic element roles.
 */
export function resolveCursorState(info: {
  dataCursor?: string | null;
  tagName?: string | null;
  role?: string | null;
  hasImageChild?: boolean;
  isExternalLink?: boolean;
}): CursorTargetState {
  const custom = info.dataCursor?.trim().toUpperCase();
  if (custom) {
    if (custom === 'VIEW' || custom === 'OPEN' || custom === 'ZOOM') {
      return { variant: 'media', label: custom };
    }
    if (custom === 'DRAG' || custom === 'MOVE') {
      return { variant: 'drag', label: custom };
    }
    if (custom === 'TEXT' || custom === 'TYPE') {
      return { variant: 'text', label: '' };
    }
    return { variant: 'interactive', label: custom.slice(0, 6) };
  }

  const tag = (info.tagName ?? '').toUpperCase();
  const role = (info.role ?? '').toLowerCase();

  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return { variant: 'text', label: '' };
  }

  if (info.hasImageChild && (tag === 'BUTTON' || tag === 'A')) {
    return { variant: 'media', label: 'VIEW' };
  }

  if (tag === 'A') {
    return {
      variant: 'interactive',
      label: info.isExternalLink ? 'GO' : 'OPEN',
    };
  }

  if (tag === 'BUTTON' || role === 'button' || role === 'tab') {
    return { variant: 'interactive', label: 'CLICK' };
  }

  return { variant: 'default', label: '' };
}
