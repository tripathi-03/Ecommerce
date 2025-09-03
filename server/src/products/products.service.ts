import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Sequelize, Op, Model, DataTypes, col, literal, cast } from 'sequelize';

interface Filters {
  name?: string;
  minPrice?: number;
  maxPrice?: number;
  categoryId?: number;
  page?: number;
  limit?: number;
  sortBy?: 'createdAt' | 'price' | 'updatedAt';
  sortOrder?: 'ASC' | 'DESC';
}

@Injectable()
export class ProductService {
  constructor(
    @InjectModel(Product)
    private readonly productModel: typeof Product,

    @InjectModel(Category)
    private readonly categoryModel: typeof Category,
  ) {}

  // Create a product
  async createProduct(createProductDto: CreateProductDto): Promise<Product> {
    const { title, price, description, categoryId, image, isActive, stock } =
      createProductDto;

    // Check if the category exists
    const category = await this.categoryModel.findByPk(categoryId);
    if (!category) {
      throw new NotFoundException('Category not found');
    }

    const product = await this.productModel.create({
      title,
      price,
      description,
      categoryId,
      image,
      isActive,
      stock,
    } as Product);

    return product;
  }

  async getAllProducts(filters: Filters): Promise<{
    products: Product[];
    total: number;
    page: number;
    limit: number;
  }> {
    const {
      name,
      minPrice,
      maxPrice,
      categoryId,
      page = 1,
      limit = 10,
      sortBy = 'createdAt',
      sortOrder = 'DESC',
    } = filters;

    console.log(`Fetching products: page=${page}, limit=${limit}`);

    const whereCondition: Record<string, any> = {};

    if (name) {
      whereCondition.title = { [Op.like]: `%${name}%` };
    }

    if (minPrice) {
      whereCondition.price = { ...whereCondition.price, [Op.gte]: minPrice };
    }

    if (maxPrice) {
      whereCondition.price = { ...whereCondition.price, [Op.lte]: maxPrice };
    }

    if (categoryId) {
      whereCondition.categoryId = categoryId;
    }

    // ✅ Validate and enforce allowed sorting fields
    const allowedSortFields = ['price', 'createdAt', 'updatedAt'];
    const finalSortBy = allowedSortFields.includes(sortBy)
      ? sortBy
      : 'createdAt';

    // ✅ Fix sorting logic for price (ensure numeric sorting)
    const orderBy: [string | any, 'ASC' | 'DESC'][] =
      finalSortBy === 'price'
        ? [[cast(col('price'), 'DECIMAL'), sortOrder]]
        : [[finalSortBy, sortOrder]];

    // ✅ Ensure `limit` and `offset` are numbers
    const finalLimit = Number(limit) > 0 ? Number(limit) : 10; // Ensure a valid limit
    const finalOffset = (Number(page) - 1) * finalLimit; // Prevent negative offsets

    // ✅ Fetch products with pagination
    const { count, rows } = await this.productModel.findAndCountAll({
      where: whereCondition,
      order: orderBy,
      limit: finalLimit,
      offset: finalOffset >= 0 ? finalOffset : 0,
    });

    return {
      products: rows,
      total: count,
      page: Number(page), // Ensure it's a number
      limit: finalLimit,
    };
  }

  // Get a single product by ID
  async getProductById(id: number): Promise<Product> {
    const product = await this.productModel.findByPk(id, {
      include: [{ model: Category }],
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }

  // Update a product
  async updateProduct(
    id: number,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const product = await this.productModel.findByPk(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const { title, price, description, categoryId, image, isActive, stock } =
      updateProductDto;

    // Check if category exists
    if (categoryId) {
      const category = await this.categoryModel.findByPk(categoryId);
      if (!category) {
        throw new NotFoundException('Category not found');
      }
      product.categoryId = categoryId;
    }

    product.title = title ?? product.title;
    product.price = price ?? product.price;
    product.description = description ?? product.description;
    product.image = image ?? product.image;
    product.isActive = isActive !== undefined ? isActive : product.isActive;
    product.stock = stock ?? product.stock;

    await product.save(); // Update the product
    return product;
  }

  // Delete a product
  async deleteProduct(id: number): Promise<void> {
    const product = await this.productModel.findByPk(id);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    await product.destroy(); // Delete the product
  }
}
