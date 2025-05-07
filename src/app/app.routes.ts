import { Routes } from '@angular/router';

const auth = () =>import('./auth/auth.module').then(data=>data.AuthModule)
const pages = () => import('./Pages/pages.module').then(data=>data.PagesModule)

export const routes: Routes = [
    {
        path: '', loadChildren: auth
      },
      {
        path: 'dashboard', loadChildren: pages
      },
];
