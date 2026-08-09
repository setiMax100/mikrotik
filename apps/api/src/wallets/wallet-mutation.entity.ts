import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Wallet } from './wallet.entity';
import { Transaction } from '../transactions/transaction.entity';

export enum MutationType {
  CREDIT = 'credit',
  DEBIT = 'debit',
}

@Entity('wallet_mutations')
export class WalletMutation {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column('decimal', { precision: 15, scale: 2 })
  amount!: number;

  @Column({
    type: 'varchar',
    length: 20,
  })
  type!: MutationType;

  @Column()
  description!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @ManyToOne(() => Wallet, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'wallet_id' })
  wallet!: Wallet;

  @Column()
  walletId!: string;

  @ManyToOne(() => Transaction, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'transaction_id' })
  transaction?: Transaction;

  @Column({ nullable: true })
  transactionId?: string;
}
