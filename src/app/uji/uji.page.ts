import { ChangeDetectionStrategy, Component, computed, ElementRef, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PageComponent } from '../page.component';
import { QUESTIONS } from './quiz';

@Component({
  selector: 'app-uji',
  imports: [PageComponent, RouterLink],
  templateUrl: './uji.page.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UjiPage {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly total = QUESTIONS.length;
  readonly index = signal(0);
  readonly chosen = signal<number | null>(null);
  readonly checked = signal(false);
  /** Jawaban yang sudah diperiksa, sesuai urutan soal. */
  readonly answers = signal<number[]>([]);

  readonly question = computed(() => QUESTIONS[this.index()]);
  readonly finished = computed(() => this.index() >= this.total);
  readonly score = computed(() => this.answers().filter((a, i) => a === QUESTIONS[i].answer).length);
  readonly missed = computed(() =>
    QUESTIONS.map((q, i) => ({ ...q, given: this.answers()[i] })).filter((q) => q.given !== q.answer),
  );

  check(event: Event): void {
    event.preventDefault();
    const chosen = this.chosen();
    if (chosen === null || this.checked()) return;
    this.answers.update((answers) => [...answers, chosen]);
    this.checked.set(true);
    this.focus('.feedback');
  }

  next(): void {
    this.index.update((i) => i + 1);
    this.chosen.set(null);
    this.checked.set(false);
    this.focus('.quiz-heading');
  }

  restart(): void {
    this.index.set(0);
    this.answers.set([]);
    this.chosen.set(null);
    this.checked.set(false);
    this.focus('.quiz-heading');
  }

  /** Pindahkan fokus ke bagian baru setelah tampilan diperbarui. */
  private focus(selector: string): void {
    setTimeout(() => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus());
  }
}
