import {
  Table,
  Column,
  Model,
  DataType,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Order } from './order_parent.entity';

@Table({ tableName: 'transactions', timestamps: true })
export class Transaction extends Model<Transaction> {
  @Column({
    type: DataType.UUID,
    defaultValue: DataType.UUIDV4,
    primaryKey: true,
  })
  id: string;

  @ForeignKey(() => Order)
  @Column({ type: DataType.INTEGER, allowNull: false })
  orderId: number;

  @BelongsTo(() => Order)
  order: Order;

  @Column({ type: DataType.STRING, allowNull: false })
  stripeTransactionId: string;

  @Column({ type: DataType.STRING, allowNull: false })
  paymentIntentId: string;

  @Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
  amountPaid: number;

  @Column({ type: DataType.STRING, allowNull: false })
  currency: string;

  @Column({
    type: DataType.ENUM('pending', 'succeeded', 'failed', 'refunded'),
    allowNull: false,
    defaultValue: 'pending',
  })
  paymentStatus: string;

  @Column({ type: DataType.STRING, allowNull: false })
  paymentMethod: string;
}
