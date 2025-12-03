import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accueil.html',
  styleUrls: ['./accueil.css']
  
})
export class Accueil {
  constructor(private router: Router) {}

  commencer() {
    this.router.navigate(['/inscription']); // redirige vers Inscription
  }
}

