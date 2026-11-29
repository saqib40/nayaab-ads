export interface Persona {
  id: string;
  name: string;
  handle: string;
  initials: string;
  avatarPath?: string;
  avatarPos?: string;
}

export const PERSONAS: Record<'ananya' | 'arjun' | 'sneha' | 'rohan', Persona> = {
  ananya: {
    id: 'ananya',
    name: 'Ananya',
    handle: '@ananya.blr',
    initials: 'AN',
    avatarPath: 'images/grid5_optimized.jpg',
    avatarPos: 'center 25%',
  },
  arjun: {
    id: 'arjun',
    name: 'Arjun',
    handle: '@arjun.k',
    initials: 'AR',
    avatarPath: 'images/tej_optimized.jpg',
    avatarPos: 'center 20%',
  },
  sneha: {
    id: 'sneha',
    name: 'Sneha',
    handle: '@sneha_m',
    initials: 'SN',
  },
  rohan: {
    id: 'rohan',
    name: 'Rohan',
    handle: '@rohan.d',
    initials: 'RK',
  },
};
