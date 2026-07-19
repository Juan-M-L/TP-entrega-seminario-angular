import { Routes } from '@angular/router';
import { LuxBody } from './lux-body/body';
import { LuxReloj } from './lux-reloj/lux-reloj';

export const routes: Routes = [
    {
        path: 'home',
        component: LuxBody
    },
    {
        path: 'watch',
        component: LuxReloj
    },
    {
        path: '**',
        component: LuxBody
    }
];
