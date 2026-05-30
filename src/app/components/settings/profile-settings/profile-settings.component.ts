import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

/**
 * Componente para editar información básica del perfil.
 * Usa @Output para enviar los datos actualizados al componente padre.
 */
@Component({
  selector: 'app-profile-settings',
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './profile-settings.component.html',
  styleUrl: './profile-settings.component.scss'
})
export class ProfileSettingsComponent {
  // Datos del usuario mostrados en el formulario.
  public userName: string = 'Jesús Bibiano';
  public userEmail: string = 'usuario@library.com';

  // Evento que envía un mensaje al componente padre al guardar cambios.
  @Output() profileSaved = new EventEmitter<string>();

  /**
   * Envía confirmación cuando el usuario guarda los datos del perfil.
   */
  public saveProfile(): void {
    this.profileSaved.emit(`Perfil actualizado: ${this.userName}`);
  }
}