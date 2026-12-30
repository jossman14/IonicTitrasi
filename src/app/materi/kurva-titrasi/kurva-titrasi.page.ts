import { ChangeDetectionStrategy, Component, inject, linkedSignal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

import { TitrationType } from '../../chemistry/titration';
import { TitrationLabComponent, TYPES } from '../../lab/titration-lab.component';
import { PageComponent } from '../../page.component';

@Component({
  selector: 'app-kurva-titrasi',
  imports: [PageComponent, TitrationLabComponent],
  templateUrl: './kurva-titrasi.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class KurvaTitrasiPage {
  private readonly query = toSignal(inject(ActivatedRoute).queryParamMap);

  readonly types = TYPES;
  /** `?jenis=wa-sb` memilih jenis awal; tombol dan pilihan di kurva mengubahnya. */
  readonly type = linkedSignal<TitrationType>(
    () => TYPES.find((t) => t.value === this.query()?.get('jenis'))?.value ?? 'sa-sb',
  );
}
