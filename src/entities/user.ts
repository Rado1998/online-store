import { Column, Entity } from 'typeorm';
import { Base } from './base';

@Entity('users')
export class User extends Base {
  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column()
  email: string;

  @Column()
  age: number;

  @Column()
  password: string;
}
