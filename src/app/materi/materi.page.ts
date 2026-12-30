import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageComponent } from '../page.component';

@Component({
  selector: 'app-materi',
  imports: [PageComponent, RouterLink],
  templateUrl: './materi.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MateriPage {}
