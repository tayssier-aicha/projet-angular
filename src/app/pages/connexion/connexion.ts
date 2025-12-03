import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './connexion.html',
  styleUrls: ['./connexion.css']
})
export class Connexion {
  email = '';
  mdp = '';
  erreur = '';

  constructor(private auth: AuthService, private router: Router) { }

  seConnecter() {
    const user = this.auth.connecter(this.email, this.mdp);
    if(user) {
      this.auth.setUserConnecte(user);
      this.router.navigate(['/commandes']);
    } else {
      this.erreur = 'Email ou mot de passe incorrect';
    }
  }
}
