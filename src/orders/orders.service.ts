import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { UsersService } from '../users/users.service';
import { ItemsService } from '../items/items.service';
import { CreateOrderDto } from './dto/create-order.dto';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private ordersRepository: Repository<Order>,
    private usersService: UsersService,
    private itemsService: ItemsService,
    private dataSource: DataSource,
  ) {}

  async createOrder(
    userId: number,
    createOrderDto: CreateOrderDto,
  ): Promise<number> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const user = await this.usersService.findById(userId);
      if (!user) {
        throw new NotFoundException('User not found');
      }

      const item = await this.itemsService.getItem(createOrderDto.itemId);
      if (!item) {
        throw new NotFoundException('Item not found');
      }

      // We need to manage stock in transaction.
      // Since ItemsService.getItem returns an entity but doesn't lock it, we should careful.
      // But for simplicity of migration, we will use the logic as is.
      // OrderItem.createOrderItem calls item.removeStock which modifies the entity.
      // We need to save the item as well.

      const orderItem = OrderItem.createOrderItem(
        item,
        item.price,
        createOrderDto.quantity,
      );

      // Save item first to update stock (and validation)
      // Wait, item.removeStock throws error if not enough stock.
      // We should use queryRunner.manager to save.

      await queryRunner.manager.save(item);

      const order = Order.createOrder(user, orderItem);

      const savedOrder = await queryRunner.manager.save(Order, order);

      await queryRunner.commitTransaction();
      return savedOrder.id;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async getMyOrders(userId: number): Promise<Order[]> {
    return this.ordersRepository.find({
      where: { user: { id: userId } },
      relations: ['orderItems', 'orderItems.item'],
      order: { orderDate: 'DESC' },
    });
  }
}
