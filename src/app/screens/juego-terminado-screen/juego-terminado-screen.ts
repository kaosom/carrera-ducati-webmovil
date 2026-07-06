import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SHARED_IMPORTS } from '../../shared/shared.imports';

/* Partials standalone */
import { HeaderApp } from '../../partials/header-app/header-app';
import { LeftSidebar } from '../../partials/left-sidebar/left-sidebar';
import { FooterApp } from '../../partials/footer-app/footer-app';

@Component({
  selector: 'app-juego-terminado-screen',
  imports: [
    ...SHARED_IMPORTS,
    HeaderApp,
    LeftSidebar,
    FooterApp
  ],
  templateUrl: './juego-terminado-screen.html',
  styleUrl: './juego-terminado-screen.scss',
})
export class JuegoTerminadoScreen implements OnInit {

  /** Controla apertura/cierre del drawer */
  public drawerOpen = false;

  // Ajuste según su app (si lo obtiene de AuthService, store, etc.)
  public isLogin = true;

  /** Puntos obtenidos en la carrera */
  public puntos = 1400;

  constructor(
    private readonly router: Router
  ) { }

  ngOnInit(): void {
  }

  toggleSidebar(): void {
    this.drawerOpen = !this.drawerOpen;
  }

  closeSidebar(): void {
    this.drawerOpen = false;
  }

  irAlInicio(): void {
    this.router.navigate(['app', 'home']);
  }

}
