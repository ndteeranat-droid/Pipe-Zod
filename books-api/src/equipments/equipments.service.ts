import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Equipment, equipments } from './equipments.data.js';
import type {
  CreateEquipmentDto,
  UpdateEquipmentDto,
} from './schemas/equipment.schema.js';

@Injectable()
export class EquipmentsService {
  private items: Equipment[] = [...equipments];
  private nextId = 5;

  findAll(type?: string, status?: string, page = 1, limit = 10) {
    let filtered = this.items;
    if (type) {
      filtered = filtered.filter((item) => item.type === type);
    }
    if (status) {
      filtered = filtered.filter((item) => item.status === status);
    }

    const start = (page - 1) * limit;
    return {
      data: filtered.slice(start, start + limit),
      meta: {
        page,
        limit,
        total: filtered.length,
        totalPages: Math.ceil(filtered.length / limit),
      },
    };
  }

  search(q: string) {
    const keyword = q.trim().toLowerCase();
    return this.items.filter((item) => item.name.toLowerCase().includes(keyword));
  }

  findOne(id: number) {
    const found = this.items.find((item) => item.id === id);
    if (!found) throw new NotFoundException(`Equipment #${id} not found`);
    return found;
  }

  create(dto: CreateEquipmentDto) {
    const created: Equipment = { id: this.nextId++, ...dto };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateEquipmentDto) {
    const item = this.findOne(id);
    const merged: Equipment = { ...item, ...dto };
    if (merged.status === 'repair' && merged.pricePerDay !== 0) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'pricePerDay',
            message: 'อุปกรณ์ที่กำลังซ่อม (repair) ต้องตั้งราคาเช่าเป็น 0 เท่านั้น',
          },
        ],
      });
    }
    Object.assign(item, dto);
    return item;
  }

  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException(`Equipment #${id} not found`);
    const [deleted] = this.items.splice(index, 1);
    return deleted;
  }
}