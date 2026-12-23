/** Armazenamento apenas no navegador. Nada é enviado. */

const KEYS = {
  resume: 'senge-ba:v5:retomar',
  priorities: 'senge-ba:prioridades',
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* armazenamento indisponível: segue sem salvar */
  }
}

export interface ResumePoint {
  hash: string;
  n: number;
  label: string;
}

export const resume = {
  get: () => read<ResumePoint | null>(KEYS.resume, null),
  set: (p: ResumePoint) => write(KEYS.resume, p),
};

export const priorities = {
  get: () => read<string[]>(KEYS.priorities, []),
  set: (ids: string[]) => write(KEYS.priorities, ids),
  clear: () => {
    try {
      localStorage.removeItem(KEYS.priorities);
    } catch {
      /* noop */
    }
  },
};
