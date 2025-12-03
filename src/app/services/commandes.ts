import { Injectable } from '@angular/core';
import { Commande } from '../models';

@Injectable({
  providedIn: 'root'
})
export class CommandesService {

  constructor() { }

  getCommandes(): Commande[] {
    const data = localStorage.getItem('commandes');
    return data ? JSON.parse(data) : [];
  }

  commander(cmd: Commande) {
    const commandes = this.getCommandes();
    commandes.push(cmd);
    localStorage.setItem('commandes', JSON.stringify(commandes));
  }

  getCommandesUser(email: string): Commande[] {
    return this.getCommandes().filter(c => c.userEmail === email);
  }

  miseAJourEtat() {
    const commandes = this.getCommandes();
    commandes.forEach(c => {
      if(c.etat === 'En préparation') c.etat = 'En route';
      else if(c.etat === 'En route') c.etat = 'Livré';
    });
    localStorage.setItem('commandes', JSON.stringify(commandes));
  }
}
