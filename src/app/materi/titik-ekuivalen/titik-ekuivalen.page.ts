import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-titik-ekuivalen',
  imports: [PageComponent, RouterLink],
  templateUrl: './titik-ekuivalen.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TitikEkuivalenPage {}
