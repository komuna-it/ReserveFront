import { Component, computed, inject, isDevMode, OnInit } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

import { SettingsFacade } from '../../settings/settingsFacade';
import { SettingsStore } from '../../settings/settingsStore';
import { SettingKey } from '../../settings/model/settingKeys';

@Component({
  selector: 'contact-page',
  standalone: true,
  imports: [TranslocoModule],
  templateUrl: './contact.html',
})
export class ContactPage implements OnInit {
  private readonly settingsFacade = inject(SettingsFacade);
  private readonly settingsStore = inject(SettingsStore);

  readonly email = computed(
    () =>
      this.settingsStore.settings().find((setting) => setting.key === SettingKey.CONTACT_EMAIL)
        ?.value ?? '',
  );

  readonly phone = computed(
    () =>
      this.settingsStore.settings().find((setting) => setting.key === SettingKey.CONTACT_PHONE)
        ?.value ?? '',
  );

  ngOnInit(): void {
    this.settingsFacade.getPublicSettings();
    if (isDevMode()) {
      console.log('ContactPage initialized getPublicSettings');
      console.log('Email:', this.email());
      console.log('Phone:', this.phone());
    }
  }
}
