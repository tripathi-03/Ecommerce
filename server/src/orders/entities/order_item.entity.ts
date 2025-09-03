import {
  Table,
  Column,
  Model,
  ForeignKey,
  DataType,
  BelongsTo,
  AutoIncrement,
  PrimaryKey,
} from 'sequelize-typescript';
import { Order } from './order_parent.entity';
import { Product } from '../../products/entities/product.entity';

@Table({
  tableName: 'Order_items',
  timestamps: true,
})
export class OrderItem extends Model<OrderItem> {
  @AutoIncrement
  @PrimaryKey
  @Column({
    type: DataType.INTEGER, // Changed to INTEGER for better compatibility
    allowNull: false,
  })
  orderItemId: number; // Unique ID for each order item

  @ForeignKey(() => Order)
  @Column({
    type: DataType.INTEGER, // Foreign key should match the type of orderId in the Order table
    allowNull: false,
  })
  orderId: number; // References Order table

  @BelongsTo(() => Order)
  order: Order; // Association with Order

  @ForeignKey(() => Product)
  @Column({
    type: DataType.INTEGER, // Foreign key should match the type of productId in the Product table
    allowNull: false,
  })
  productId: number; // References Product table

  @BelongsTo(() => Product)
  product: Product; // Association with Product

  @Column({
    type: DataType.INTEGER,
    allowNull: false,
    defaultValue: 1,
  })
  quantity: number; // Number of products ordered

  @Column({
    type: DataType.DECIMAL(10, 2), // Price should be stored as DECIMAL for accurate pricing
    allowNull: false,
  })
  priceAtPurchase: number; // Price at the time of order (Immutable)

  @Column({
    type: DataType.DECIMAL(10, 2), // Use DECIMAL for monetary values
    allowNull: false,
  })
  totalPrice: number; // quantity * priceAtPurchase (Redundant but helps in queries)
}
