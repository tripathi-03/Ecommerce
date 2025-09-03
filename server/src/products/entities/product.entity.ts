import {
  Table,
  Column,
  Model,
  ForeignKey,
  BelongsTo,
  DataType,
} from 'sequelize-typescript';
import { Category } from '../../categories/entities/category.entity';

@Table({ tableName: 'Products', timestamps: true }) // Enables createdAt and updatedAt fields
export class Product extends Model<Product> {
  @Column({ primaryKey: true, autoIncrement: true })
  id: number;

  @Column({ type: DataType.STRING, allowNull: false })
  title: string;

  @Column({ type: DataType.DECIMAL(10, 2), allowNull: false })
  price: number;

  @Column({ type: DataType.TEXT, allowNull: true })
  description: string;

  // Many-to-One relationship with Category
  @ForeignKey(() => Category)
  @Column({ type: DataType.INTEGER })
  categoryId: number;

  @BelongsTo(() => Category)
  category: Category;

  @Column({ type: DataType.STRING, allowNull: false })
  image: string;

  @Column({ type: DataType.INTEGER, defaultValue: 0 })
  stock: number;

  @Column({ type: DataType.BOOLEAN, defaultValue: true })
  isActive: boolean;
}
