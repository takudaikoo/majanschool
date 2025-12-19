export enum SlotStatus {
  OPEN = 'OPEN',         // Waiting for more people
  CONFIRMED = 'CONFIRMED', // 4 people gathered
  FULL = 'FULL',         // Max capacity
  CLOSED = 'CLOSED'      // Past or cancelled
}

export interface TimeSlot {
  id: string;
  startTime: string; // "09:00"
  endTime: string;   // "11:00"
  currentParticipants: number;
  maxParticipants: number;
  hasInstructor: boolean;
  status: SlotStatus;
}

export interface DailySchedule {
  date: Date;
  slots: TimeSlot[];
}

export type PlayerLevel = 'cherry' | 'sunflower' | 'rose';

export interface BookingForm {
  name: string;
  phone: string;
  level: PlayerLevel | null;
}