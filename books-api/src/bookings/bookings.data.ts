export interface Booking {
  id: number;
  room: 'R301' | 'R302' | 'R401' | 'R402';
  bookedBy: string;
  date: string;
  startHour: number;
  hours: number;
}

export const bookings: Booking[] = [
  { id: 1, room: 'R301', bookedBy: 'Teeranat Thapna', date: '2026-12-10', startHour: 9, hours: 2 },
  { id: 2, room: 'R302', bookedBy: 'Somchai Jaidee', date: '2026-12-10', startHour: 13, hours: 3 },
  { id: 3, room: 'R401', bookedBy: 'Suda Rakrian', date: '2026-12-11', startHour: 10, hours: 1 },
];