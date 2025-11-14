import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  orderId: string;

  @Column()
  orderDate: Date;

  @Column('decimal')
  totalAmount: number;

  @Column()
  status: string;

  @ManyToOne(() => User, (user) => user.orderHistory)
  user: User;
}
