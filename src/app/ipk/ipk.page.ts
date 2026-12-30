import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageComponent } from '../page.component';

@Component({
  selector: 'app-ipk',
  imports: [PageComponent, RouterLink],
  templateUrl: './ipk.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IpkPage {}
