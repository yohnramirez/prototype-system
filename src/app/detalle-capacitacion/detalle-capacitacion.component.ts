import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormControl, NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DatePipe } from '@angular/common';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';

import { CapacitacionStore } from '../store/capacitacion.store';
import { Training, Participant, Modality, MODALITIES, NoteKind, NOTE_KINDS } from '../../models/capacitacion.models';

@Component({
  selector: 'app-detalle-capacitacion',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule, MatTabsModule, MatFormFieldModule, MatSelectModule,
    MatInputModule, MatDatepickerModule, MatNativeDateModule,
    MatIconModule, MatButtonModule, MatTableModule, MatChipsModule, DatePipe
  ],
  templateUrl: './detalle-capacitacion.component.html',
  styleUrl: './detalle-capacitacion.component.css'
})
export class DetalleCapacitacionComponent implements OnInit {

  private route = inject(ActivatedRoute);

  private router = inject(Router);

  private fb = inject(NonNullableFormBuilder);

  public store = inject(CapacitacionStore);

  private snack = inject(MatSnackBar);

  public readonly NOTE_KINDS = NOTE_KINDS;

  training!: Training;

  form = this.fb.group({
    type: ['', Validators.required],
    modality: this.fb.control<Modality>(MODALITIES[0], { validators: Validators.required }),
    city: ['', Validators.required],
    businessLine: ['', Validators.required],
    startDate: [null as Date | null, Validators.required],
    endDate: [null as Date | null, Validators.required],
    quota: [1, [Validators.required, Validators.min(1)]],
    costCenter: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
    trainerId: [null as number | null, Validators.required],
  });

  noteForm = this.fb.group({
    kind: this.fb.control<NoteKind>(NOTE_KINDS[0], { validators: [Validators.required] }),
    relatedDate: [null as Date | null],
    participantId: [null as number | null],
    title: [''],
    text: ['', [Validators.required, Validators.minLength(3)]],
    score: [null as number | null],
    maxScore: [null as number | null],
  });

  displayedCols = ['document', 'name', 'email', 'actions'];
  noteCtrl = new FormControl<string>('', { nonNullable: true });

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id') ?? this.route.snapshot.queryParamMap.get('id'));
    const t = this.store.getById(id);
    if (!t) { this.router.navigate(['/consulta-capacitacion']); return; }
    this.training = t;

    // Inicializa form con datos
    this.form.patchValue({
      type: t.type,
      modality: t.modality,
      city: t.city,
      businessLine: t.businessLine,
      startDate: new Date(t.startDate),
      endDate: new Date(t.endDate),
      quota: t.quota,
      costCenter: t.costCenter,
      trainerId: t.trainerId
    });
  }

  datesValid(): boolean {
    const s = this.form.value.startDate as Date | null;
    const e = this.form.value.endDate as Date | null;
    return !s || !e ? true : e >= s;
  }

  save(): void {
    if (this.form.invalid || !this.datesValid()) return;
    const v = this.form.value;

    this.store.updateInfo(this.training.id, {
      type: v.type!, modality: v.modality!, city: v.city!, businessLine: v.businessLine!,
      startDate: (v.startDate as Date).toISOString(),
      endDate: (v.endDate as Date).toISOString(),
      quota: v.quota!, costCenter: v.costCenter!, trainerId: v.trainerId!
    });
    this.snack.open('Capacitación actualizada', 'Cerrar', { duration: 2500, panelClass: 'snackbar-success' });
  }

  addParticipantDemo(): void {
    const nextId = (this.training.participants.at(-1)?.id ?? 0) + 1;
    const p: Participant = {
      id: nextId,
      document: `10${Math.floor(Math.random() * 900000000 + 100000000)}`,
      name: 'Nuevo Participante',
      email: `nuevo${nextId}@nexabpo.com`
    };
    this.store.addParticipant(this.training.id, p);
    this.training = this.store.getById(this.training.id)!; // refresca referencia
  }

  removeParticipant(pid: number): void {
    this.store.removeParticipant(this.training.id, pid);
    this.training = this.store.getById(this.training.id)!;
  }

  addNote(): void {
    if (this.noteForm.invalid) return;
    const v = this.noteForm.value;

    // Normaliza fechas
    const relatedISO = v.relatedDate ? (v.relatedDate as Date).toISOString().slice(0, 10) : undefined;

    this.store.addNote(this.training.id, {
      id: Date.now(),
      kind: v.kind!,
      title: v.title ?? undefined,
      text: v.text!,
      relatedDate: relatedISO,
      participantId: v.participantId ?? undefined,
      score: v.score ?? undefined,
      maxScore: v.maxScore ?? undefined,
      attachments: [],
      createdAt: new Date().toISOString(),
      author: 'Maria Gomez'
    });

    // refresca referencia y resetea el form
    this.training = this.store.getById(this.training.id)!;
    this.noteForm.reset({ kind: 'Taller', relatedDate: null, participantId: null, title: '', text: '', score: null, maxScore: null });
  }

  participantName(id?: number) {
    if (!id) return '';
    return this.training.participants.find(p => p.id === id)?.name ?? `#${id}`;
  }

  goBack() { history.back(); }
}
