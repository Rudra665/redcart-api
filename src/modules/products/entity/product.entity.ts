import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column('decimal')
  price: number;

  @Column({ nullable: true })
  description?: string;

  @Column('simple-array')
  colours: string[];

  @Column('simple-array')
  sizes: string[];

  @Column({ default: 0 })
  stock: number;

  @Column({ nullable: true })
  imageUrl?: string;
}
