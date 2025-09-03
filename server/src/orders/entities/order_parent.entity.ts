import {
  Table,
  Column,
  Model,
  ForeignKey,
  DataType,
  HasMany,
  AutoIncrement,
  HasOne,
} from 'sequelize-typescript';
import { Users } from '../../users/entities/user.entity';
import { OrderItem } from './order_item.entity';
import { ShippingAddress } from '../../shippings/entities/shipping_address.entity';
import { Transaction } from './transaction.entity';

@Table({
  tableName: 'Orders',
  timestamps: true, // Enables createdAt and updatedAt columns
})
export class Order extends Model<Order> {
  @AutoIncrement
  @Column({
    type: DataType.INTEGER, // Changed to INTEGER for MySQL compatibility
    primaryKey: true,
    allowNull: false,
  })
  orderId: number; // Unique identifier for the order

  @ForeignKey(() => Users)
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  userId: string; // Foreign key referencing the Users table

  @ForeignKey(() => ShippingAddress)
  @Column({
    type: DataType.STRING,
    allowNull: false, // Order must have a shipping address
  })
  shippingId: string; // References Shipping Address table

  @Column({
    type: DataType.DECIMAL(10, 2),
    allowNull: false,
    defaultValue: 0.0,
  })
  totalAmount: number; // Total amount of the order

  @Column({
    type: DataType.ENUM('pending', 'completed', 'cancelled'),
    allowNull: false,
    defaultValue: 'pending',
  })
  status: string; // Status of the order

  @HasMany(() => OrderItem)
  orderItems: OrderItem[]; // Relationship with Order Items

  @HasOne(() => Transaction)
  transaction: Transaction;
}
