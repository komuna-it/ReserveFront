import { Routes } from '@angular/router';
import { UsersTable } from '../pages/admin/components/users-table/users-table';
import { AdminSettings } from '../pages/admin/components/admin-settings/admin-settings';

export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('../pages/admin/admin').then((m) => m.AdminPage),
    children: [
      {
        path: '',
        redirectTo: 'reservations',
        pathMatch: 'full',
      },
      {
        path: 'reservations',
        loadChildren: () => import('./reservations.routes').then((m) => m.RESERVATIONS_ROUTES),
      },
      {
        path: 'pricing',
        loadComponent: () =>
          import('../pages/admin/components/admin-pricing/admin-pricing').then(
            (m) => m.AdminPricing,
          ),
      },
      {
        path: 'organizations',
        loadComponent: () =>
          import('../pages/admin/components/organization-list/organization-list').then(
            (m) => m.OrganizationList,
          ),
        data: { organizationListMode: 'admin' },
      },
      {
        path: 'rooms',
        loadComponent: () => import('../pages/admin/components/rooms/rooms').then((m) => m.Rooms),
      },
      {
        path: 'users',
        loadComponent: () =>
          import('../pages/admin/components/users-table/users-table').then((m) => m.UsersTable),
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('../pages/admin/components/admin-settings/admin-settings').then(
            (m) => m.AdminSettings,
          ),
      },
      {
        path: 'statistics',
        loadComponent: () =>
          import('../pages/admin/components/statistics/statistics.component').then(
            (m) => m.StatisticsComponent,
          ),
      },
      {
        path: 'google-calendar',
        loadComponent: () =>
          import('../pages/admin/components/google-calendar/google-calendar').then(
            (m) => m.GoogleCalendar,
          ),
      },
    ],
  },
];
