import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CommandesService } from '../../services/commandes';
import { AuthService } from '../../services/auth';
import { Commande } from '../../models';

@Component({
  selector: 'app-suivi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './suivi.html',
  styleUrls: ['./suivi.css']
})
export class Suivi implements OnInit {
  commandes: Commande[] = [];

  constructor(private cmdService: CommandesService, private auth: AuthService) {}

  ngOnInit() {
    const user = this.auth.getUserConnecte();
    if(user) this.commandes = this.cmdService.getCommandesUser(user.email);

    setInterval(() => {
      this.cmdService.miseAJourEtat();
      if(user) this.commandes = this.cmdService.getCommandesUser(user.email);
    }, 10000);
  }
}
