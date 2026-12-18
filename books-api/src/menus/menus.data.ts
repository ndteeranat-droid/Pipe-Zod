export interface Menu {
  id: number;
  name: string;
  shop: string;
  category: 'rice' | 'noodle' | 'drink' | 'dessert';
  price: number;
  spicyLevel: number;
}

export const menus: Menu[] = [
  { id: 1, name: 'ข้าวผัดกะเพราหมูสับ', shop: 'ป้าแดงตามสั่ง', category: 'rice', price: 45, spicyLevel: 4 },
  { id: 2, name: 'ก๋วยเตี๋ยวต้มยำน้ำข้น', shop: 'ลุงชัยก๋วยเตี๋ยว', category: 'noodle', price: 50, spicyLevel: 3 },
  { id: 3, name: 'ชาไทยเย็น', shop: 'Cafe Maejo', category: 'drink', price: 35, spicyLevel: 0 },
  { id: 4, name: 'บัวลอยไข่หวาน', shop: 'ขนมหวานแม่ศรี', category: 'dessert', price: 30, spicyLevel: 0 },
];