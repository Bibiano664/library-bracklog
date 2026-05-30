import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { SettingCardComponent } from '../../components/settings/setting-card/setting-card.component';
import { ProfileSettingsComponent } from '../../components/settings/profile-settings/profile-settings.component';
import { NotificationSettingsComponent } from '../../components/settings/notification-settings/notification-settings.component';

/**
 * Página principal de Settings.
 * Integra componentes creados desde cero usando Inputs, Outputs,
 * estilos con Tailwind y componentes de Angular Material.
 */
@Component({
  selector: 'app-settings',
  imports: [
    CommonModule,
    SettingCardComponent,
    ProfileSettingsComponent,
    NotificationSettingsComponent
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {
  // Mensaje que se actualiza cuando los componentes hijos emiten eventos.
  public message: string = 'Realiza cambios en la configuración del sistema.';

  /**
   * Recibe eventos desde los componentes hijos y actualiza el mensaje.
   */
  public showMessage(eventMessage: string): void {
    this.message = eventMessage;
  }

  /**
   * Recibe el estado del componente de notificaciones.
   */
  public showNotificationStatus(status: boolean): void {
    this.message = status
      ? 'Las notificaciones fueron activadas.'
      : 'Las notificaciones fueron desactivadas.';
  }
}