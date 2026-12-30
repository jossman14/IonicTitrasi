import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-video',
  imports: [PageComponent, RouterLink],
  templateUrl: './video.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoPage {}
