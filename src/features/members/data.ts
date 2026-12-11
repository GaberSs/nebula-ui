export type Role = 'Owner' | 'Admin' | 'Editor' | 'Viewer';
export type Status = 'active' | 'invited' | 'suspended';

export interface Member {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  mrr: number; // contribution in USD / month
  lastSeen: string; // ISO date
}

const FIRST = ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa', 'Felipe', 'Gabi', 'Hugo', 'Iris', 'João', 'Karen', 'Léo', 'Mara', 'Nina', 'Otto', 'Paula', 'Rafa', 'Sofia', 'Théo', 'Vera'];
const LAST = ['Alves', 'Barros', 'Costa', 'Dias', 'Esteves', 'Farias', 'Gomes', 'Haddad', 'Ikeda', 'Ju', 'Klein', 'Lima', 'Moraes', 'Nunes', 'Pires', 'Queiroz', 'Rocha', 'Souza', 'Teixeira', 'Vargas'];
const ROLES: Role[] = ['Owner', 'Admin', 'Editor', 'Viewer'];
const STATUS: Status[] = ['active', 'active', 'active', 'invited', 'suspended'];

// Deterministic pseudo-random so the dataset is stable across reloads.
const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};

export const MEMBERS: Member[] = Array.from({ length: 48 }, (_, i) => {
  const first = FIRST[Math.floor(rand(i + 1) * FIRST.length)]!;
  const last = LAST[Math.floor(rand(i + 2) * LAST.length)]!;
  const days = Math.floor(rand(i + 7) * 60);
  return {
    id: `usr_${(1000 + i).toString(36)}`,
    name: `${first} ${last}`,
    email: `${first}.${last}`.toLowerCase().replace(/\s/g, '') + '@acme.dev',
    role: i === 0 ? 'Owner' : ROLES[Math.floor(rand(i + 3) * (ROLES.length - 1)) + 1]!,
    status: STATUS[Math.floor(rand(i + 4) * STATUS.length)]!,
    mrr: Math.round((rand(i + 5) * 480 + 20) / 5) * 5,
    lastSeen: new Date(Date.now() - days * 86_400_000).toISOString(),
  };
});

/** Simulates a network request so TanStack Query's loading/success states are real. */
export function fetchMembers(): Promise<Member[]> {
  return new Promise((resolve) => setTimeout(() => resolve(MEMBERS), 900));
}
