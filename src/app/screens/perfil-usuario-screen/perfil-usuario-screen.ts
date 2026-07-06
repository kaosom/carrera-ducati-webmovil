import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { SHARED_IMPORTS } from '../../shared/shared.imports';
import { HeaderApp } from '../../partials/header-app/header-app';
import { LeftSidebar } from '../../partials/left-sidebar/left-sidebar';
import { FooterApp } from '../../partials/footer-app/footer-app';
import { PerfilUsuarioUI, UsuariosService } from '../../services/usuarios-service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-perfil-usuario-screen',
  imports: [
    ...SHARED_IMPORTS,
    HeaderApp,
    LeftSidebar,
    FooterApp
  ],
  templateUrl: './perfil-usuario-screen.html',
  styleUrl: './perfil-usuario-screen.scss',
})
export class PerfilUsuarioScreen implements OnInit {

  public drawerOpen = false;
  public isLogin = true;
  public userProfile!: PerfilUsuarioUI;
  public errors: Partial<Record<keyof PerfilUsuarioUI, string>> = {};
  public showSuccessAlert = false;
  public isLoading = false;

  // Edades de 18 a 80
  public edades: Array<{ value: number }> = [];

  constructor(
    private readonly usuariosService: UsuariosService,
    private readonly router: Router,
    private readonly cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.llenarArrayEdades();
    this.cargarPerfil();
  }

  private llenarArrayEdades(): void {
    this.edades = Array.from({ length: 63 }, (_, i) => ({ value: i + 18 }));
  }

  private cargarPerfil(): void {
    const stored = localStorage.getItem('usuario_ducati');
    if (stored) {
      try {
        this.userProfile = JSON.parse(stored);
      } catch (e) {
        this.userProfile = this.getDefaultProfile();
      }
    } else {
      this.userProfile = this.getDefaultProfile();
    }
  }

  private getDefaultProfile(): PerfilUsuarioUI {
    return {
      first_name: 'Angel Gabriel',
      last_name: 'Sosa Morales',
      email: 'angel.sosa@buap.mx',
      telefono: '2221234567',
      estado: 'Puebla',
      ciudad: 'Puebla',
      edad: 21,
      codigo: 'DUC-87429',
      fecha_registro: '2026-06-15T10:30:00Z',
      rolEtiqueta: 'DOCENTE BUAP'
    };
  }

  public toggleSidebar(): void {
    this.drawerOpen = !this.drawerOpen;
  }

  public closeSidebar(): void {
    this.drawerOpen = false;
  }

  public guardarCambios(): void {
    if (this.isLoading) return;

    this.errors = {};
    const valid = this.validarPerfil();

    if (!valid) return;

    this.isLoading = true;
    setTimeout(() => {
      localStorage.setItem('usuario_ducati', JSON.stringify(this.userProfile));
      this.isLoading = false;
      this.showSuccessAlert = true;
      this.cdr.detectChanges(); // Notifica el cambio de estado en modo Zoneless
      
      // Ocultar alerta de éxito después de 4 segundos
      setTimeout(() => {
        this.showSuccessAlert = false;
        this.cdr.detectChanges(); // Notifica el cambio de estado en modo Zoneless
      }, 4000);
    }, 800);
  }

  public cancelarEdicion(): void {
    this.errors = {};
    this.cargarPerfil();
  }

  private validarPerfil(): boolean {
    let valid = true;

    if (!this.userProfile.first_name?.trim()) {
      this.errors.first_name = 'El nombre es obligatorio.';
      valid = false;
    }

    if (!this.userProfile.last_name?.trim()) {
      this.errors.last_name = 'Los apellidos son obligatorios.';
      valid = false;
    }

    if (!this.userProfile.telefono?.trim()) {
      this.errors.telefono = 'El teléfono es obligatorio.';
      valid = false;
    } else {
      const digits = this.userProfile.telefono.replace(/\D/g, '');
      if (digits.length !== 10) {
        this.errors.telefono = 'El teléfono debe contener 10 dígitos.';
        valid = false;
      }
    }

    if (!this.userProfile.ciudad?.trim()) {
      this.errors.ciudad = 'La ciudad es obligatoria.';
      valid = false;
    }

    if (!this.userProfile.estado?.trim()) {
      this.errors.estado = 'El estado es obligatorio.';
      valid = false;
    }

    if (this.userProfile.edad === null || this.userProfile.edad === undefined) {
      this.errors.edad = 'Seleccione una edad.';
      valid = false;
    }

    return valid;
  }

  public getInitials(): string {
    const fn = this.userProfile?.first_name || '';
    const ln = this.userProfile?.last_name || '';
    const first = fn.trim().charAt(0) || '';
    const second = ln.trim().charAt(0) || '';
    return (first + second).toUpperCase();
  }
}

