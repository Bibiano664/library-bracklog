import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

/**
 * Componente reutilizable para mostrar una tarjeta de configuración.
 * Usa Inputs para recibir información y Output para enviar acciones al componente padre.
 */
@Component({
  selector: 'app-setting-card',
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule
  ],
  templateUrl: './setting-card.component.html',
  styleUrl: './setting-card.component.scss'
})
export class SettingCardComponent {
  // Título que se recibe desde el componente padre.
  @Input() title: string = '';

  // Descripción que se recibe desde el componente padre.
  @Input() description: string = '';

  // Texto del botón que se recibe desde el componente padre.
  @Input() buttonText: string = 'Guardar';

  // Evento que se envía al componente padre cuando se presiona el botón.
  @Output() actionClick = new EventEmitter<string>();

  /**
   * Emite el título de la tarjeta al componente padre.
   */
  public sendAction(): void {
    this.actionClick.emit(this.title);
  }
}