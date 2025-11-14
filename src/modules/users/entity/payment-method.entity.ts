import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';

@Entity('payment_methods')
export class PaymentMethod {
  @PrimaryGeneratedColumn('uuid')
  methodId: string;

  @Column()
  type: string;

  @Column({ nullable: true })
  upiId?: string;

  @Column({ nullable: true })
  cardType?: string;

  @Column({ nullable: true })
  lastFourDigits?: string;

  @Column({ nullable: true })
  expirationDate?: string;

  @Column({ default: false })
  isDefault: boolean;

  @ManyToOne(() => User, (user) => user.paymentMethods)
  user: User;
}
