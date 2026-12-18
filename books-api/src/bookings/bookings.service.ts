import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Booking, bookings } from './bookings.data.js';
import type {
  CreateBookingDto,
  UpdateBookingDto,
} from './schemas/booking.schema.js';

@Injectable()
export class BookingsService {
  private items: Booking[] = [...bookings];
  private nextId = 4;

  findAll(room?: string, date?: string, page = 1, limit = 10) {
    let filtered = this.items;
    if (room) {
      filtered = filtered.filter((item) => item.room === room);
    }
    if (date) {
      filtered = filtered.filter((item) => item.date === date);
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
    return this.items.filter((item) =>
      item.bookedBy.toLowerCase().includes(keyword),
    );
  }

  findOne(id: number) {
    const found = this.items.find((item) => item.id === id);
    if (!found) throw new NotFoundException(`Booking #${id} not found`);
    return found;
  }

  create(dto: CreateBookingDto) {
    const created: Booking = { id: this.nextId++, ...dto };
    this.items.push(created);
    return created;
  }

  update(id: number, dto: UpdateBookingDto) {
    const item = this.findOne(id);
    const merged: Booking = { ...item, ...dto };
    if (merged.startHour + merged.hours > 20) {
      throw new BadRequestException({
        statusCode: 400,
        message: 'ข้อมูลที่ส่งมาไม่ถูกต้อง',
        errors: [
          {
            field: 'hours',
            message: 'เวลาสิ้นสุดการจอง (startHour + hours) ต้องไม่เกิน 20 นาฬิกา',
          },
        ],
      });
    }
    Object.assign(item, dto);
    return item;
  }

  remove(id: number) {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) throw new NotFoundException(`Booking #${id} not found`);
    const [deleted] = this.items.splice(index, 1);
    return deleted;
  }
}
