import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

/**
 * Componente para activar o desactivar notificaciones.
 * Recibe información con @Input y comunica cambios con @Output.
 */
@Component({
  selector: 'app-notification-settings',
  imports: [
    CommonModule,
    MatSlideToggleModule
  ],
  templateUrl: './notification-settings.component.html',
  styleUrl: './notification-settings.component.scss'
})
export class NotificationSettingsComponent {
  // Recibe el título de la opción de notificación.
  @Input() title: string = 'Notificaciones';

  // Recibe la descripción de la opción.
  @Input() description: string = '';

  // Estado inicial de la notificación.
  @Input() enabled: boolean = true;

  // Emite el nuevo estado al componente padre.
  @Output() statusChanged = new EventEmitter<boolean>();

  /**
   * Cambia el estado de las notificaciones y lo envía al componente padre.
   */
  public changeStatus(): void {
    this.enabled = !this.enabled;
    this.statusChanged.emit(this.enabled);
  }
}