import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
} from 'typeorm';
import { Router } from '../routers/router.entity';
import { Package } from '../packages/package.entity';

export enum VoucherStatus {
  UNUSED = 'unused',
  ACTIVE = 'active',
  EXPIRED = 'expired',
}

@Entity('vouchers')
export class Voucher {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true })
  code!: string;

  @Column()
  password!: string;

  @Column({
    type: 'varchar',
    length: 20,
    default: VoucherStatus.UNUSED,
  })
  status!: VoucherStatus;

  @Column({ nullable: true })
  activatedAt?: Date;

  @Column({ nullable: true })
  expiresAt?: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Router, { onDelete: 'CASCADE' })
  router!: Router;

  @Column()
  routerId!: string;

  @ManyToOne(() => Package, { onDelete: 'CASCADE' })
  package!: Package;

  @Column()
  packageId!: string;
}
