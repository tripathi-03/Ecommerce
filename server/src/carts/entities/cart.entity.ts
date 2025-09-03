import { Column, Model, Table, ForeignKey } from 'sequelize-typescript';
import { Users } from '../../users/entities/user.entity'; // Assuming you have a User model
import { Product } from '../../products/entities/product.entity'; // Assuming you have a Product model

@Table
export class Cart extends Model<Cart> {
  @ForeignKey(() => Users)
  @Column
  userId: string; // Reference to User (UUID)

  @ForeignKey(() => Product)
  @Column
  productId: number; // Reference to Product (product ID)

  @Column
  price: number; // Price of the product at the time it was added to the cart

  @Column
  quantity: number; // Quantity of the product added to the cart
}
