import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Menu, menus } from './menus.data.js';
import type { CreateMenuDto, UpdateMenuDto } from './schemas/menu.schema.js';

@Injectable()
export class MenusService {
  private items: Menu[] = [...menus];
  private nextId = 5;

  findAll(category?: string, maxPrice?: number, page = 1, limit = 10) {
    let filtered = this.items;
    if (category) {
      filtered = filtered.filter((item) => item.category === category);
    }
    if (maxPrice !== undefined) {
      filtered = filtered.filter((item) => item.price <= maxPrice);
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
    return this.items.filter(
      (item) =>
        item.name.toLowerCase().includes(keyword) ||
        item.shop.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number) {
    const found = this.items.find((item) => item.id === id);
    if (!found) throw new NotFoundException(`Menu #${id} not found`);
    return found;
  }

  create(dto: CreateMenuDto) {
    const created: Menu = { id: this.nextId++, ...dto };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateMenuDto) {
    const item = this.findOne(id);
    const merged: Menu = { ...item, ...dto };
    if (
      (merged.category === 'drink' || merged.category === 'dessert') &&
      merged.spicyLevel !== 0
    ) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'spicyLevel',
            message: 'เมนูประเภท drink หรือ dessert ต้องมี spicyLevel เป็น 0 เท่านั้น',
          },
        ],
      });
    }
    Object.assign(item, dto);
    return item;
  }

  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException(`Menu #${id} not found`);
    const [deleted] = this.items.splice(index, 1);
    return deleted;
  }
}
