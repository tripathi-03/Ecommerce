import { UUIDV4 } from 'sequelize';
import {
  Column,
  CreatedAt,
  DataType,
  ForeignKey,
  Model,
  Table,
  Unique,
  UpdatedAt,
} from 'sequelize-typescript';
import { Role } from './role.entity';

@Table
export class Users extends Model {
  @Column({
    primaryKey: true,
    type: DataType.UUID,
    defaultValue: UUIDV4,
  })
  userId!: string;

  @Column({
    allowNull: false,
    validate: {
      notNull: {
        msg: 'Name cannot be null',
      },
      notEmpty: {
        msg: 'Name cannot be an empty string',
      },
    },
  })
  name: string;

  @Unique
  @Column({
    allowNull: false,
    validate: {
      isEmail: true,
      max: 20,
    },
  })
  email: string;

  @Column({
    allowNull: false,
    validate: {
      min: 6,
    },
  })
  password: string;

  @ForeignKey(() => Role)
  @Column({
    type: DataType.UUID,
    allowNull: false,
  })
  roleId!: string;

  @Column({
    allowNull: true,
    type: DataType.TEXT,
  })
  token!: string;

  @CreatedAt
  @Column
  createdAt: Date;

  @UpdatedAt
  @Column
  updatedAt: Date;
}
