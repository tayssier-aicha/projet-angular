import { Injectable } from '@angular/core';
import { User } from '../models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor() { }

  inscrire(user: User) {
    localStorage.setItem(user.email, JSON.stringify(user));
  }

  connecter(email: string, mdp: string): User | null {
    const user = JSON.parse(localStorage.getItem(email) || 'null');
    return user && user.mdp === mdp ? user : null;
  }

  setUserConnecte(user: User) {
    localStorage.setItem('userConnecte', JSON.stringify(user));
  }

  getUserConnecte(): User | null {
    return JSON.parse(localStorage.getItem('userConnecte') || 'null');
  }

  deconnecter() {
    localStorage.removeItem('userConnecte');
  }
}
