import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SHARED_IMPORTS } from '../../shared/shared.imports';

/* Partials standalone */
import { HeaderApp } from '../../partials/header-app/header-app';
import { LeftSidebar } from '../../partials/left-sidebar/left-sidebar';
import { FooterApp } from '../../partials/footer-app/footer-app';

@Component({
  selector: 'app-nuevo-look-screen',
  imports: [
    ...SHARED_IMPORTS,
    HeaderApp,
    LeftSidebar,
    FooterApp
  ],
  templateUrl: './nuevo-look-screen.html',
  styleUrl: './nuevo-look-screen.scss',
})
export class NuevoLookScreen implements OnInit {

  /** Controla apertura/cierre del drawer */
  public drawerOpen = false;

  // Ajuste según su app (si lo obtiene de AuthService, store, etc.)
  public isLogin = true;

  /** Modelo de lentes seleccionado */
  public selectedLentes = 'CARDUC 001/S';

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

  selectLentes(modelo: string): void {
    this.selectedLentes = modelo;
  }

  omitir(): void {
    this.router.navigate(['app', 'juego-simulado']);
  }

  usarLentes(): void {
    // Aquí se podría guardar el lente seleccionado en una sesión/servicio si fuera necesario
    this.router.navigate(['app', 'juego-simulado']);
  }

}
