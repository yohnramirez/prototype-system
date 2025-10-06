export type TrainingStatus = 'Asignado' | 'En curso' | 'Cancelado' | 'Finalizado';

export const MODALITIES = ['Virtual', 'Presencial', 'Mixta'] as const;

export type Modality = typeof MODALITIES[number];

export const NOTE_KINDS = ['Taller', 'Evaluación', 'Observación', 'Retroalimentación'];

export type NoteKind = typeof NOTE_KINDS[number];

export interface Option { value: string | number; label: string; }

export interface Participant {
  id: number;
  document: string;
  name: string;
  email: string;
}

export interface AttendanceDay {
  id: number;
  date: string;
  present: number;
  absent: number;
}

export interface Note {
  id: number;
  kind: NoteKind;
  title?: string;
  text: string;
  relatedDate?: string;
  participantId?: number;
  score?: number;
  maxScore?: number;
  attachments?: string[];
  createdAt: string;
  author: string;
}

export interface Training {
  id: number;
  type: string;
  modality: Modality;
  city: string;
  businessLine: string;
  startDate: string;
  endDate: string;
  quota: number;
  costCenter: string;
  trainerId: number;

  status: TrainingStatus;
  participants: Participant[];
  attendance: AttendanceDay[];
  notes: Note[];
}

