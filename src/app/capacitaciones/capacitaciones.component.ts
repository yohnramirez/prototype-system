import { Component, computed, inject, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

// Componentes de Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

interface Option {
  value: string | number;
  label: string;
};

@Component({
  selector: 'app-capacitaciones',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatSelectModule, MatInputModule,
    MatDatepickerModule, MatNativeDateModule, MatIconModule, MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './capacitaciones.component.html',
  styleUrl: './capacitaciones.component.css'
})
export class CapacitacionesComponent {

  private formBuilder = inject(FormBuilder);

  private snackBar = inject(MatSnackBar)

  public test = { };

  // Opciones a modo de prueba
  trainingTypes: Option[] = [
    { value: 'induccion', label: 'Inducción' },
    { value: 'calidad', label: 'Calidad' },
    { value: 'producto', label: 'Producto' },
  ];

  cities: Option[] = [
    { value: 'bogota', label: 'Bogotá' },
    { value: 'medellin', label: 'Medellín' },
    { value: 'cali', label: 'Cali' },
  ];

  businessLines: Option[] = [
    { value: 'banca', label: 'Banca' },
    { value: 'seguros', label: 'Seguros' },
    { value: 'telecom', label: 'Telecom' },
  ];

  trainers: Option[] = [
    { value: 101, label: 'María Gómez' },
    { value: 102, label: 'Juan Pérez' },
    { value: 103, label: 'Ana Ruiz' },
  ];

  modalities: Option[] = [
    { value: 1, label: 'Presencial' },
    { value: 2, label: 'Virtual' },
    { value: 3, label: 'Mixto' },
  ];

  form = this.formBuilder.group({
    trainingType: ['', Validators.required],
    modality: ['', Validators.required],
    city: ['', Validators.required],
    businessLine: ['', Validators.required],
    startDate: [null as Date | null, Validators.required],
    endDate: [null as Date | null, Validators.required],
    quota: [1, [Validators.required, Validators.min(1)]],
    trainerId: [null as number | null, Validators.required],
    costCenter: ['0', [Validators.pattern(/^\d+$/)]],
  });

  public datesValid(): boolean {
    const startDate = this.form.value.startDate as Date | null;
    const endDate = this.form.value.endDate as Date | null;

    return !startDate || !endDate ? true : endDate >= startDate;
  }

  public submit() {
    if (this.form.invalid || !this.datesValid()) return;

    const paylaod = {
      ...this.form.value,
      startDate: (this.form.value.startDate as Date)?.toISOString(),
      endDate: (this.form.value.endDate as Date)?.toISOString(),
    };

    console.log('Creando capacitacion...', paylaod);

    this.openSnackBar();
  }

  public openSnackBar() {
    this.snackBar.open('Capacitacion creada exitosamente!','', { duration: 3000, panelClass: ['snackbar-success'] });
  }

  public goBack() {
    history.back();
  }
}
