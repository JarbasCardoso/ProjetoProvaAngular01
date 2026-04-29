import { Routes } from '@angular/router';
import { Funcionarios } from './components/funcionarios/funcionarios';
import { Cargos } from './components/cargos/cargos';
import { Departamentos } from './components/departamentos/departamentos';

export const routes: Routes = [
  { path: 'funcionarios', component: Funcionarios },
  { path: 'cargos', component: Cargos },
  { path: 'departamentos', component: Departamentos },
  { path: '', redirectTo: 'funcionarios', pathMatch: 'full' }
];