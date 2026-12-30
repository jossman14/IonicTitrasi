import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-praktikum',
  imports: [PageComponent, RouterLink],
  templateUrl: './praktikum.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PraktikumPage {}
