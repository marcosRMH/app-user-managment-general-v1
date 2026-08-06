export interface UserListItem {
  id: string;
  name: string;
  email: string;
  groups: string[];
  status: 'active' | 'inactive';
}

export const mockUsers: UserListItem[] = [
  {
    id: '1',
    name: 'Ana Martínez',
    email: 'ana.martinez@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'active',
  },
  {
    id: '2',
    name: 'Carlos Gómez',
    email: 'carlos.gomez@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'active',
  },
  {
    id: '3',
    name: 'Lucía Fernández',
    email: 'lucia.fernandez@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'active',
  },
  {
    id: '4',
    name: 'Miguel Rodríguez',
    email: 'miguel.rodriguez@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'inactive',
  },
  {
    id: '5',
    name: 'Sofía López',
    email: 'sofia.lopez@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'active',
  },
  {
    id: '6',
    name: 'Javier Sánchez',
    email: 'javier.sanchez@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'inactive',
  },
  {
    id: '7',
    name: 'Valentina Torres',
    email: 'valentina.torres@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'active',
  },
  {
    id: '8',
    name: 'Diego Ramírez',
    email: 'diego.ramirez@example.com',
    groups: ['PORTAL_ADMIN_WEB'],
    status: 'active',
  },
];
