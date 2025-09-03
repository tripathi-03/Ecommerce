import {
  Table,
  Column,
  Model,
  ForeignKey,
  DataType,
} from 'sequelize-typescript';
import { Users } from '../../users/entities/user.entity';

@Table({
  tableName: 'shipping_addresses',
  timestamps: true,
})
export class ShippingAddress extends Model<ShippingAddress> {
  @Column({
    type: DataType.STRING,
    primaryKey: true,
    defaultValue: DataType.UUIDV4, // Auto-generate UUID
    allowNull: false,
  })
  shippingId: string; // Unique ID for each shipping address

  @ForeignKey(() => Users)
  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  userId: string; // References Users table

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  addressLine1: string; // Required Address Line 1

  @Column({
    type: DataType.STRING,
    allowNull: true, // Optional Address Line 2
  })
  addressLine2?: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  city: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  state: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  country: string;

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  pincode: string; // Postal Code

  @Column({
    type: DataType.STRING,
    allowNull: false,
  })
  mobileNumber1: string; // Required Primary Contact

  @Column({
    type: DataType.STRING,
    allowNull: true, // Optional Secondary Contact
  })
  mobileNumber2?: string;
}
