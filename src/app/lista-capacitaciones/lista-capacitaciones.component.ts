import { Route, Router } from '@angular/router';
import { AfterViewInit, Component, ViewChild, inject } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';

type TrainingRow = {
  id: number;
  type: string;
  status: 'Asignado' | 'En curso' | 'Cancelado' | 'Finalizado'
};

const MOCK_DATA: TrainingRow[] = [
  { id: 7543, type: 'Entrenamiento formativo', status: 'Asignado' },
  { id: 7542, type: 'Entrenamiento corporativo', status: 'En curso' },
  { id: 7541, type: 'Entrenamiento formativo', status: 'En curso' },
  { id: 7540, type: 'Entrenamiento corporativo', status: 'Cancelado' },
  { id: 7539, type: 'Entrenamiento corporativo', status: 'Finalizado' },
];

@Component({
  selector: 'app-lista-capacitaciones',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule, MatFormFieldModule, MatInputModule, MatIconModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatButtonModule, MatTooltipModule
  ],
  templateUrl: './lista-capacitaciones.component.html',
  styleUrl: './lista-capacitaciones.component.css'
})
export class ListaCapacitacionesComponent implements AfterViewInit {

  displayedColumns: (keyof TrainingRow | 'actions')[] = ['id', 'type', 'status', 'actions'];
  dataSource = new MatTableDataSource<TrainingRow>(MOCK_DATA);
  searchCtrl = new FormControl('', { nonNullable: true });

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

    // Búsqueda por id, type o status
    this.dataSource.filterPredicate = (data, filter) => {
      const f = filter.trim().toLowerCase();
      return (
        data.id.toString().includes(f) ||
        data.type.toLowerCase().includes(f) ||
        data.status.toLowerCase().includes(f)
      );
    };

    this.searchCtrl.valueChanges
      .pipe(debounceTime(250), distinctUntilChanged())
      .subscribe(v => (this.dataSource.filter = v ?? ''));
  }

  constructor(private router: Router) {}

  view(r: TrainingRow) { console.log('ver', r); /* navegar a detalle */ }
  edit(r: { id: number }) { this.router.navigate(['/capacitacion', r.id]) /* navegar a edición */ }
  goBack() { history.back(); }
}
