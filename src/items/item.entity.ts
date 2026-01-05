import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('items')
export class Item {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  price: number;

  @Column()
  stock: number;

  removeStock(quantity: number) {
    const restStock = this.stock - quantity;
    if (restStock < 0) {
      throw new Error('need more stock');
    }
    this.stock = restStock;
  }
}
