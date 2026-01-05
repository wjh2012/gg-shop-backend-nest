import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './item.entity';
import { CreateItemDto } from './dto/create-item.dto';

@Injectable()
export class ItemsService {
  constructor(
    @InjectRepository(Item)
    private itemsRepository: Repository<Item>,
  ) {}

  async getAllItems(): Promise<Item[]> {
    return this.itemsRepository.find();
  }

  async getItem(id: number): Promise<Item> {
    const item = await this.itemsRepository.findOneBy({ id });
    if (!item) {
      throw new NotFoundException('Item not found');
    }
    return item;
  }

  async createItem(createItemDto: CreateItemDto): Promise<number> {
    const item = this.itemsRepository.create(createItemDto);
    const savedItem = await this.itemsRepository.save(item);
    return savedItem.id;
  }

  async updateItem(id: number, updateItemDto: CreateItemDto): Promise<void> {
    const item = await this.getItem(id);
    item.name = updateItemDto.name;
    item.price = updateItemDto.price;
    item.stock = updateItemDto.stock;
    await this.itemsRepository.save(item);
  }

  async deleteItem(id: number): Promise<void> {
    await this.itemsRepository.delete(id);
  }
}
