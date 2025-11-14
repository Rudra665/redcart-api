import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { User } from './user.entity';
import { Optional } from '@nestjs/common';

@Entity('address')
export class Address {
  @PrimaryGeneratedColumn('uuid')
  addressId: string;

  @Column()
  @Optional()
  name: string;

  @Column()
  street: string;

  @Column()
  city: string;

  @Column()
  state: string;

  @Column()
  zipCode: string;

  @Column()
  country: string;

  @Column({ default: false })
  @Optional()
  isDefault: boolean;

  @ManyToOne(() => User, (user) => user.shippingAddresses)
  user: User;
}
