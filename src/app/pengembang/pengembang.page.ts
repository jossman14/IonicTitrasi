import { ChangeDetectionStrategy, Component } from '@angular/core';

import { PageComponent } from '../page.component';

@Component({
  selector: 'app-pengembang',
  imports: [PageComponent],
  templateUrl: './pengembang.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PengembangPage {}
