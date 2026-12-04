import { laboratories } from './laboratories';

export function readProgress(): string[] {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem('discretalab-progress') || '[]');
    if (!Array.isArray(stored)) return [];
    return stored.filter((id): id is string => typeof id === 'string' && laboratories.some(lab => lab.id === id));
  } catch {
    return [];
  }
}
