import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FigureComponent } from '../../figure.component';
import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-indikator-buatan',
  imports: [PageComponent, RouterLink, FigureComponent],
  templateUrl: './indikator-buatan.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndikatorBuatanPage {}
