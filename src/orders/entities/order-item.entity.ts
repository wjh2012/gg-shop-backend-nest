import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Item } from '../../items/item.entity';
import { Order } from './order.entity';

@Entity('order_items')
export class OrderItem {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Item, { eager: true })
  @JoinColumn({ name: 'item_id' })
  item: Item;

  @ManyToOne(() => Order, (order) => order.orderItems)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column()
  orderPrice: number;

  @Column()
  count: number;

  static createOrderItem(
    item: Item,
    orderPrice: number,
    count: number,
  ): OrderItem {
    const orderItem = new OrderItem();
    orderItem.item = item;
    orderItem.orderPrice = orderPrice;
    orderItem.count = count;
    item.removeStock(count);
    return orderItem;
  }
}
