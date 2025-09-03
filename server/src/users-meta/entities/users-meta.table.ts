import {
  Table,
  Column,
  Model,
  ForeignKey,
  DataType,
} from 'sequelize-typescript';
import { Users } from '../../users/entities/user.entity';

@Table({ tableName: 'Users_meta' })
export class UsersMeta extends Model<UsersMeta> {
  @ForeignKey(() => Users)
  @Column({
    type: DataType.UUID,
    allowNull: false,
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  userId!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true, // Profile pic is optional
  })
  profilePic!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false, // Mandatory field
  })
  addressLine1!: string;

  @Column({
    type: DataType.STRING,
    allowNull: true, // Optional
  })
  addressLine2!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false, // Mandatory
  })
  country!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false, // Mandatory
  })
  state!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false, // Mandatory
  })
  district!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false, // Mandatory
  })
  pincode!: string;

  @Column({
    type: DataType.STRING,
    allowNull: false, // Mandatory
  })
  mobileNumber!: string;
}
