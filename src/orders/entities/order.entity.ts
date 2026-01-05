import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { User } from '../../users/user.entity';
import { OrderItem } from './order-item.entity';
import { OrderStatus } from '../../common/enums/order-status.enum';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, { eager: true })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @OneToMany(() => OrderItem, (orderItem) => orderItem.order, {
    cascade: true,
    eager: true,
  })
  orderItems: OrderItem[];

  @CreateDateColumn()
  orderDate: Date;

  @Column({
    type: 'simple-enum',
    enum: OrderStatus,
    default: OrderStatus.ORDER,
  })
  status: OrderStatus;

  static createOrder(user: User, ...orderItems: OrderItem[]): Order {
    const order = new Order();
    order.user = user;
    order.orderItems = orderItems;
    order.status = OrderStatus.ORDER;
    return order;
  }
}
