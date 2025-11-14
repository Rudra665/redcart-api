import {
  Entity,
  PrimaryColumn,
  Column,
  OneToMany,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { Address } from './address.entity';
import { PaymentMethod } from './payment-method.entity';
import { Order } from './order.entity';
import { Wishlist } from './wishlist.entity';

@Entity('users')
export class User {
  @PrimaryColumn()
  userId: number;

  @Column({ unique: true })
  email: string;

  @Column()
  username: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  profilePictureUrl: string;

  @Column({ default: 'active' })
  accountStatus: string;

  @Column()
  registrationDate: Date;

  @Column()
  lastLoginDate: Date;

  @Column()
  role: string;

  @Column('simple-array')
  permissions: string[];

  @OneToOne(() => Address, { cascade: true, eager: true })
  @JoinColumn()
  address: Address;

  @OneToMany(() => Address, (address) => address.user, {
    cascade: true,
    eager: true,
  })
  shippingAddresses: Address[];

  @OneToMany(() => PaymentMethod, (method) => method.user, {
    cascade: true,
    eager: true,
  })
  paymentMethods: PaymentMethod[];

  @Column('jsonb')
  preferences: {
    newsletterSubscription: boolean;
    marketingEmails: boolean;
    preferredLanguage: string;
    theme: string;
    currency: string;
  };

  @OneToMany(() => Order, (order) => order.user, { cascade: true, eager: true })
  orderHistory: Order[];

  @OneToMany(() => Wishlist, (wishlist) => wishlist.user, {
    cascade: true,
    eager: true,
  })
  wishlist: Wishlist[];

  @Column('jsonb')
  dashboardAccess: {
    sections: string[];
    restrictedActions: string[];
  };

  @Column('jsonb')
  activityLog: {
    activityId: string;
    type: string;
    timestamp: string;
    ip?: string;
    details?: string;
  }[];
}
