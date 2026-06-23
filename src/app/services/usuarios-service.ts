import { Injectable } from '@angular/core';

export interface RegistroUser {
  id_usuario: string;
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  confirm_password: string;
  curp: string;
  rfc: string;
  grado_estudios: string;
  direccion: string;
  estado: string;
  telefono: string;
  ciudad: string;
  edad: number | null;
  terminos_condiciones: boolean;
}

export interface PerfilUsuarioUI {
  id_usuario?: string;
  first_name: string;
  last_name: string;
  email: string;
  telefono: string;
  estado: string;
  ciudad: string;
  edad: number | null;

  // extras para UI
  codigo?: string;
  fecha_registro?: string; // ISO
  photoUrl?: string;
  rolEtiqueta?: string; // ej. "DOCENTE BUAP"
}

export type RegistroErrors = Partial<Record<keyof RegistroUser, string>>;

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {

  /* =========================================================
     1) ESQUEMA (modelo base)
     ========================================================= */
  public esquemaUser(): RegistroUser {
    return {
      id_usuario: '',
      first_name: '',
      last_name: '',
      email: '',
      password: '',
      confirm_password: '',
      curp: '',
      rfc: '',
      grado_estudios: '',
      direccion: '',
      estado: '',
      telefono: '',
      ciudad: '',
      edad: null,
      terminos_condiciones: false
    };
  }

  public validarUsuario(user: RegistroUser): RegistroErrors {
    const errors: RegistroErrors = {};

    if (!user.id_usuario || user.id_usuario.length !== 8) {
      errors.id_usuario = 'El ID de usuario debe tener exactamente 8 caracteres.';
    } else if (!/^[a-zA-Z0-9]+$/.test(user.id_usuario)) {
      errors.id_usuario = 'El ID solo puede contener letras y números, sin espacios.';
    }

    if (!user.first_name) {
      errors.first_name = 'El nombre es requerido.';
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(user.first_name.trim())) {
      errors.first_name = 'El nombre solo puede contener texto.';
    }

    if (!user.last_name) {
      errors.last_name = 'El apellido es requerido.';
    } else if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(user.last_name.trim())) {
      errors.last_name = 'El apellido solo puede contener texto.';
    }

    if (!user.email) {
      errors.email = 'El correo electrónico es requerido.';
    } else if (!/^\S+@\S+\.\S+$/.test(user.email)) {
      errors.email = 'El correo electrónico no es válido.';
    }

    if (!user.password) {
      errors.password = 'La contraseña es requerida.';
    }

    if (!user.confirm_password) {
      errors.confirm_password = 'Debes confirmar tu contraseña.';
    } else if (user.password !== user.confirm_password) {
      errors.confirm_password = 'Las contraseñas no coinciden.';
    }

    if (!user.curp) {
      errors.curp = 'La CURP es requerida.';
    } else if (!/^[a-zA-Z0-9]+$/.test(user.curp)) {
      errors.curp = 'La CURP solo puede contener letras y números, sin espacios.';
    }

    if (!user.rfc) {
      errors.rfc = 'El RFC es requerido.';
    } else if (!/^[a-zA-Z0-9]+$/.test(user.rfc)) {
      errors.rfc = 'El RFC solo puede contener letras y números, sin espacios.';
    }

    if (!user.grado_estudios) {
      errors.grado_estudios = 'El grado de estudios es requerido.';
    }

    if (!user.direccion) {
      errors.direccion = 'La dirección es requerida.';
    }

    if (!user.estado) {
      errors.estado = 'El estado es requerido.';
    }

    if (!user.telefono) {
      errors.telefono = 'El teléfono es requerido.';
    }

    if (!user.ciudad) {
      errors.ciudad = 'La ciudad es requerida.';
    }

    if (!user.edad) {
      errors.edad = 'La edad es requerida.';
    }

    if (!user.terminos_condiciones) {
      errors.terminos_condiciones = 'Debes aceptar los términos y condiciones.';
    }

    return errors;
  }

}
