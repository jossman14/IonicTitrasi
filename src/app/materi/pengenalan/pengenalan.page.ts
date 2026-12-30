import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { FigureComponent } from '../../figure.component';
import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-pengenalan',
  imports: [PageComponent, RouterLink, FigureComponent],
  templateUrl: './pengenalan.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PengenalanPage {}
