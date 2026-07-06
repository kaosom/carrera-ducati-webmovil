import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { SHARED_IMPORTS } from '../../shared/shared.imports';

@Component({
  selector: 'app-juego-simulado-screen',
  imports: [
    ...SHARED_IMPORTS
  ],
  templateUrl: './juego-simulado-screen.html',
  styleUrl: './juego-simulado-screen.scss',
})
export class JuegoSimuladoScreen implements OnInit, OnDestroy {

  /** Tiempo de simulación en segundos */
  public countdown = 5;
  
  private timerInterval: any;

  constructor(
    private readonly router: Router
  ) { }

  ngOnInit(): void {
    this.startSimulationTimer();
  }

  ngOnDestroy(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  /**
   * Inicia el temporizador de la simulación
   */
  private startSimulationTimer(): void {
    this.timerInterval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        this.finalizarJuego();
      }
    }, 1000);
  }

  /**
   * Salta la simulación y va a la pantalla de juego terminado
   */
  public finalizarJuego(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
    this.router.navigate(['app', 'juego-terminado']);
  }

}
