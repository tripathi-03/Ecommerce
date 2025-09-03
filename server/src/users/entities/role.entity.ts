import { Column, DataType, Model, Table } from 'sequelize-typescript';

@Table
export class Role extends Model {
  @Column({
    primaryKey: true,
    type: DataType.STRING(36),
    defaultValue: DataType.UUIDV4,
  })
  roleId!: string;
  @Column({
    type: DataType.STRING,
    allowNull: false,
    unique: true,
  })
  name!: string;
}
