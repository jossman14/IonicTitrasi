import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IonBackButton, IonButtons, IonContent, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/angular';

/** Kerangka halaman: toolbar, tombol menu atau kembali, dan satu judul h1. */
@Component({
  selector: 'app-page',
  imports: [IonBackButton, IonButtons, IonContent, IonHeader, IonMenuButton, IonTitle, IonToolbar],
  template: `
    <ion-header>
      <ion-toolbar>
        <ion-buttons slot="start">
          <ion-menu-button aria-label="Buka menu"></ion-menu-button>
          @if (back()) {
            <ion-back-button [defaultHref]="back()" text="" aria-label="Kembali"></ion-back-button>
          }
        </ion-buttons>
        <ion-title>{{ bar() || heading() }}</ion-title>
      </ion-toolbar>
    </ion-header>
    <ion-content>
      <article class="page">
        <h1>{{ heading() }}</h1>
        <ng-content />
      </article>
    </ion-content>
  `,
  styles: ':host { display: contents; }',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageComponent {
  readonly heading = input.required<string>();
  readonly bar = input('');
  readonly back = input('');
}
