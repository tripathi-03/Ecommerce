import {
  Table,
  Column,
  Model,
  PrimaryKey,
  AutoIncrement,
  DataType,
} from 'sequelize-typescript';

@Table({ tableName: 'Categories' })
export class Category extends Model<Category> {
  @PrimaryKey
  @AutoIncrement
  @Column
  id: number;

  @Column({
    unique: true,
  })
  name: string;

  @Column({
    type: DataType.STRING, // Explicitly set the data type
    allowNull: true,
  })
  description: string;
}
