import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';

export enum UserRole {
  SUPERADMIN = 'superadmin',
  ADMIN = 'admin',
  VENDOR = 'vendor',
  OWNER = 'owner',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  @Column({ unique: true, nullable: true })
  phone?: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: UserRole.OWNER,
  })
  role!: UserRole;

  @Column({ unique: true, nullable: true })
  referralCode?: string;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  upline?: User;

  @Column({ nullable: true })
  uplineId?: string;

  @Column({ default: true })
  isActive!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
