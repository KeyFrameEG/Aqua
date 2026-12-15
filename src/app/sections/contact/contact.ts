import { Component, computed, effect, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ContentService } from '../../core/content.service';
import { ContactService } from '../../core/contact.service';
import { minTrimmedLength, optionalEmail, phone, requiredText } from '../../core/contact-validators';

type Field = 'name' | 'phone' | 'email' | 'date' | 'level' | 'service' | 'message';
/** Visual order of the fields, used to focus the first invalid one. */
const FIELD_ORDER: Field[] = ['name', 'phone', 'email', 'date', 'level', 'service', 'message'];

@Component({
  selector: 'af-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
})
export class Contact {
  private content = inject(ContentService);
  private contact = inject(ContactService);
  private router = inject(Router);
  data = this.content.data;
  ui = computed(() => this.data()!.ui);
  site = computed(() => this.data()!.site);

  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [requiredText, minTrimmedLength(2)] }),
    phone: new FormControl('', { nonNullable: true, validators: [requiredText, phone] }),
    email: new FormControl('', { nonNullable: true, validators: [optionalEmail] }),
    date: new FormControl('', { nonNullable: true }),
    level: new FormControl('', { nonNullable: true }),
    service: new FormControl('', { nonNullable: true }),
    message: new FormControl('', { nonNullable: true, validators: [Validators.maxLength(1000)] }),
    website: new FormControl('', { nonNullable: true }), // honeypot: hidden from people, bots fill it in
  });
  attempted = signal(false);
  status = signal<'idle' | 'sending' | 'error'>('idle');

  constructor() {
    effect(() => {
      const b = this.data()?.booking;
      if (!b) { return; }
      const { level, service } = this.form.controls;
      if (!b.levels.includes(level.value)) { level.setValue(b.levels[0]); }
      if (!b.services.includes(service.value)) { service.setValue(b.services[0]); }
    });
  }

  wa(e: Event) { e.preventDefault(); this.content.openWhatsApp(); }

  /** True when the field's error should be shown: invalid and touched, or after a submit attempt. */
  showError(field: Field): boolean {
    const c = this.form.controls[field];
    return c.invalid && (c.touched || this.attempted());
  }

  hasError(field: Field, error: string): boolean {
    return this.form.controls[field].hasError(error);
  }

  async submit() {
    if (this.status() === 'sending') { return; }
    this.attempted.set(true);
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      const first = FIELD_ORDER.find((f) => this.form.controls[f].invalid);
      if (first) { document.getElementById('f-' + first)?.focus(); }
      return;
    }

    this.status.set('sending');
    const v = this.form.getRawValue();
    try {
      if (v.website) {
        // Honeypot filled: pretend it worked, send nothing.
        await new Promise((resolve) => setTimeout(resolve, 800));
      } else {
        await this.contact.send({ ...v, lang: this.content.lang() });
      }
    } catch (err) {
      console.error('[Contact] Sending failed:', err);
      this.status.set('error');
      return;
    }
    await this.router.navigateByUrl('/thank-you');
  }
}
