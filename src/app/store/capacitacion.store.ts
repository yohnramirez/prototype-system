import { Injectable, signal } from '@angular/core';
import { AttendanceDay, Note, Option, Participant, Training } from '../../models/capacitacion.models';

@Injectable({ providedIn: 'root' })
export class CapacitacionStore {

    trainingTypes: Option[] = [
        { value: 'formativo', label: 'Entrenamiento formativo' },
        { value: 'corporativo', label: 'Entrenamiento corporativo' },
        { value: 'producto', label: 'Entrenamiento de producto' },
    ];
    cities: Option[] = [
        { value: 'bogota', label: 'Bogotá' },
        { value: 'medellin', label: 'Medellín' },
        { value: 'cali', label: 'Cali' },
    ];
    businessLines: Option[] = [
        { value: 'atencion', label: 'Atención al cliente' },
        { value: 'ventas', label: 'Ventas' },
        { value: 'cobranzas', label: 'Cobranzas' },
    ];
    trainers: Option[] = [
        { value: 101, label: 'Pepito Perez' },
        { value: 102, label: 'María Gómez' },
        { value: 103, label: 'Juan Pérez' },
    ];

    private _rows = signal<Training[]>([
        {
            id: 7543,
            type: 'formativo',
            modality: 'Presencial',
            city: 'bogota',
            businessLine: 'atencion',
            startDate: '2025-09-30T00:00:00.000Z',
            endDate: '2025-10-10T00:00:00.000Z',
            quota: 10,
            costCenter: '1001201',
            trainerId: 101,
            status: 'Asignado',
            participants: [
                { id: 1, document: '1012345678', name: 'Daniela Ruiz', email: 'druiz@nexabpo.com' },
                { id: 2, document: '1034567890', name: 'Carlos Melo', email: 'cmelo@nexabpo.com' },
            ],
            attendance: [
                { id: 1, date: '2025-10-01', present: 8, absent: 2 },
                { id: 2, date: '2025-10-02', present: 9, absent: 1 },
            ],
            notes: [
                {
                    id: 1, kind: 'Taller', text: 'Taller introductorio', relatedDate: '2025-10-01',
                    createdAt: '2025-09-25T10:00:00.000Z', author: 'María'
                },
                {
                    id: 2, kind: 'Evaluación', text: 'Quiz módulo 1', relatedDate: '2025-10-02',
                    score: 18, maxScore: 20, createdAt: '2025-10-02T18:00:00.000Z', author: 'Juan'
                },
            ],
        },
        {
            id: 7542, type: 'corporativo', modality: 'Virtual', city: 'medellin', businessLine: 'ventas',
            startDate: '2025-10-05T00:00:00.000Z', endDate: '2025-10-12T00:00:00.000Z', quota: 12, costCenter: '2002100',
            trainerId: 102, status: 'En curso', participants: [], attendance: [], notes: []
        },
        {
            id: 7541, type: 'formativo', modality: 'Mixta', city: 'cali', businessLine: 'cobranzas',
            startDate: '2025-09-20T00:00:00.000Z', endDate: '2025-09-28T00:00:00.000Z', quota: 8, costCenter: '3003300',
            trainerId: 103, status: 'Finalizado', participants: [], attendance: [], notes: []
        },
    ]);

    rows = this._rows.asReadonly();

    getById(id: number): Training | undefined {
        return this._rows().find(r => r.id === id);
    }

    updateInfo(id: number, patch: Partial<Training>) {
        this._rows.update(list => list.map(r => r.id === id ? { ...r, ...patch } : r));
    }

    addParticipant(id: number, p: Participant) {
        this._rows.update(list => list.map(r => r.id === id ? { ...r, participants: [...r.participants, p] } : r));
    }
    removeParticipant(id: number, participantId: number) {
        this._rows.update(list => list.map(r => r.id === id ? { ...r, participants: r.participants.filter(p => p.id !== participantId) } : r));
    }

    addNote(id: number, n: Note) {
        this._rows.update(list => list.map(r => r.id === id ? { ...r, notes: [n, ...r.notes] } : r));
    }
}