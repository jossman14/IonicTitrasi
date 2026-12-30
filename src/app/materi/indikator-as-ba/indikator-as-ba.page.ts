import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { INDICATORS } from '../../chemistry/indicators';
import { formatFixed } from '../../chemistry/number';
import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-indikator-as-ba',
  imports: [PageComponent, RouterLink],
  templateUrl: './indikator-as-ba.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndikatorAsBaPage {
  readonly indicators = INDICATORS;
  readonly fixed = formatFixed;
}
