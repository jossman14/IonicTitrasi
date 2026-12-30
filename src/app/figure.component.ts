import { ChangeDetectionStrategy, Component, input } from '@angular/core';

/** Gambar materi. Tanpa `src`, tampil keterangan jujur bahwa gambarnya belum ada. */
@Component({
  selector: 'app-figure',
  template: `
    <figure>
      @if (src()) {
        <img [src]="src()" [alt]="alt() || caption()" width="1200" height="900" />
      } @else {
        <p class="figure-missing">Gambar belum tersedia.</p>
      }
      <figcaption>{{ caption() }}</figcaption>
    </figure>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FigureComponent {
  readonly caption = input.required<string>();
  readonly src = input('');
  readonly alt = input('');
}
