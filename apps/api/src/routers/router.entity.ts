import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { User } from '../users/user.entity';

@Entity('routers')
export class Router {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  ipAddress!: string;

  @Column({ default: 8728 })
  apiPort!: number;

  @Column()
  username!: string;

  @Column()
  password!: string;

  @Column({ default: 'offline' })
  status!: 'online' | 'offline';

  @Column({ nullable: true })
  lastSync?: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => User)
  owner!: User;

  @Column()
  ownerId!: string;
}
