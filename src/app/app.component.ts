import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonRouterLink,
  IonRouterOutlet,
  IonSplitPane,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  bookOutline,
  calculatorOutline,
  checkboxOutline,
  flagOutline,
  flaskOutline,
  homeOutline,
  listOutline,
  personOutline,
} from 'ionicons/icons';

@Component({
  selector: 'app-root',
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonContent,
    IonIcon,
    IonItem,
    IonLabel,
    IonList,
    IonMenu,
    IonMenuToggle,
    IonRouterLink,
    IonRouterOutlet,
    IonSplitPane,
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  readonly menu = [
    { title: 'Beranda', url: '/', icon: 'home-outline' },
    { title: 'Kompetensi Dasar', url: '/kd', icon: 'flag-outline' },
    { title: 'Indikator Pencapaian', url: '/ipk', icon: 'list-outline' },
    { title: 'Materi', url: '/materi', icon: 'book-outline' },
    { title: 'Praktikum', url: '/materi/praktikum', icon: 'flask-outline' },
    { title: 'Kalkulator', url: '/kalkulator', icon: 'calculator-outline' },
    { title: 'Uji Pemahaman', url: '/uji', icon: 'checkbox-outline' },
    { title: 'Pengembang', url: '/pengembang', icon: 'person-outline' },
  ];

  constructor() {
    addIcons({
      bookOutline,
      calculatorOutline,
      checkboxOutline,
      flagOutline,
      flaskOutline,
      homeOutline,
      listOutline,
      personOutline,
    });
  }
}
