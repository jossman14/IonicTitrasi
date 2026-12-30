import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageComponent } from '../page.component';

@Component({
  selector: 'app-main-menu',
  imports: [PageComponent, RouterLink],
  templateUrl: './main-menu.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainMenuPage {}
