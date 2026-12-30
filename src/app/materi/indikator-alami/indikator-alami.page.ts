import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FigureComponent } from '../../figure.component';
import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-indikator-alami',
  imports: [PageComponent, RouterLink, FigureComponent],
  templateUrl: './indikator-alami.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IndikatorAlamiPage {}
