import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: 'home', loadComponent: () => import('./home/home.component').then(x => x.HomeComponent), title: 'Inicio' },
    { path: 'capacitacion', loadComponent: () => import('./capacitaciones/capacitaciones.component').then(x => x.CapacitacionesComponent), title: 'Nueva capacitación' },
    { path: 'consulta-capacitacion', loadComponent: () => import('./lista-capacitaciones/lista-capacitaciones.component').then(x => x.ListaCapacitacionesComponent), title: 'Consulta capacitación' },
    { path: 'capacitacion/:id', loadComponent: () => import('./detalle-capacitacion/detalle-capacitacion.component').then(x => x.DetalleCapacitacionComponent), title: 'Detalle capacitación' },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    { path: '**', redirectTo: 'home' },
];
