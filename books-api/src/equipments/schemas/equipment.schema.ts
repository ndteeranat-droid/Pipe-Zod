import { z } from 'zod';

export const EquipmentTypeSchema = z.enum([
  'camera',
  'laptop',
  'sensor',
  'projector',
]);

export const EquipmentStatusSchema = z.enum([
  'available',
  'borrowed',
  'repair',
]);

const BaseEquipmentSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'ต้องระบุชื่ออุปกรณ์')
    .max(120, 'ชื่ออุปกรณ์ต้องไม่เกิน 120 อักขระ'),
  type: EquipmentTypeSchema,
  status: EquipmentStatusSchema,
  pricePerDay: z
    .number()
    .int('ราคาเช่าต่อวันต้องเป็นจำนวนเต็ม')
    .min(0, 'ราคาเช่าต่อวันต้องไม่ติดลบ')
    .max(5000, 'ราคาเช่าต่อวันต้องไม่เกิน 5,000'),
  year: z
    .number()
    .int('ปี พ.ศ. ต้องเป็นจำนวนเต็ม')
    .min(2550, 'ปี พ.ศ. ต้องตั้งแต่ 2550 ขึ้นไป')
    .max(2569, 'ปี พ.ศ. ต้องไม่เกิน 2569'),
});

export const CreateEquipmentSchema = BaseEquipmentSchema.refine(
  (data) => !(data.status === 'repair' && data.pricePerDay !== 0),
  {
    message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องตั้งราคาเช่าเป็น 0 เท่านั้น',
    path: ['pricePerDay'],
  },
);

export const UpdateEquipmentSchema = BaseEquipmentSchema.partial()
  .strict()
  .refine((data) => Object.keys(data).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  })
  .refine(
    (data) =>
      !(
        data.status === 'repair' &&
        data.pricePerDay !== undefined &&
        data.pricePerDay !== 0
      ),
    {
      message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องตั้งราคาเช่าเป็น 0 เท่านั้น',
      path: ['pricePerDay'],
    },
  );

export const QueryEquipmentsSchema = z.object({
  category: EquipmentTypeSchema.optional(),
  status: EquipmentStatusSchema.optional(),
  page: z.coerce
    .number()
    .int('page ต้องเป็นจำนวนเต็ม')
    .min(1, 'page ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .default(1),
  limit: z.coerce
    .number()
    .int('limit ต้องเป็นจำนวนเต็ม')
    .min(1, 'limit ต้องเป็นจำนวนเต็มตั้งแต่ 1 ขึ้นไป')
    .max(50, 'limit ต้องไม่เกิน 50')
    .default(10),
});

export const SearchEquipmentsSchema = z.object({
  q: z
    .string({ error: 'ต้องระบุคำค้น q ใน Query String' })
    .trim()
    .min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateEquipmentDto = z.infer<typeof CreateEquipmentSchema>;
export type UpdateEquipmentDto = z.infer<typeof UpdateEquipmentSchema>;
export type QueryEquipmentsDto = z.infer<typeof QueryEquipmentsSchema>;
export type SearchEquipmentsDto = z.infer<typeof SearchEquipmentsSchema>;
