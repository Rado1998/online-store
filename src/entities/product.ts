import { Column, Entity } from 'typeorm';
import { Base } from './base';

@Entity('products')
export class Product extends Base {
  @Column()
  name: string;

  @Column()
  price: number;

  @Column()
  description: string;
}
