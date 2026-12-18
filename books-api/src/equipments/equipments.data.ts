export interface Equipment {
  id: number;
  name: string;
  type: 'camera' | 'laptop' | 'sensor' | 'projector';
  status: 'available' | 'borrowed' | 'repair';
  pricePerDay: number;
  year: number;
}

export const equipments: Equipment[] = [
  { id: 1, name: 'Canon EOS R50', type: 'camera', status: 'available', pricePerDay: 500, year: 2566 },
  { id: 2, name: 'MacBook Pro 14', type: 'laptop', status: 'borrowed', pricePerDay: 800, year: 2567 },
  { id: 3, name: 'DHT22 Temp Sensor', type: 'sensor', status: 'available', pricePerDay: 50, year: 2565 },
  { id: 4, name: 'Epson EB-X51', type: 'projector', status: 'repair', pricePerDay: 400, year: 2564 },
];