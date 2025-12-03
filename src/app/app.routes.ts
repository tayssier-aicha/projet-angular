import { RouterModule, Routes } from '@angular/router';
import { NgModule } from '@angular/core';
import { Accueil } from './pages/accueil/accueil';
import { Connexion } from './pages/connexion/connexion';
import { Inscription } from './pages/inscription/inscription';
import { Commandes } from './pages/commandes/commandes';
import { Suivi } from './pages/suivi/suivi';
import { Profil } from './pages/profil/profil';

export const routes: Routes = [
  { path: '', component: Accueil },
  { path: 'connexion', component: Connexion },
  { path: 'inscription', component: Inscription },
  { path: 'commandes', component: Commandes },
  { path: 'suivi', component: Suivi },
  { path: 'profil', component: Profil },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)], // NE DOIT APPARAÎTRE QU’UNE SEULE FOIS
  exports: [RouterModule]
})
export class AppRoutingModule {}
