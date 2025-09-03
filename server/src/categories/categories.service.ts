import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize'; // Sequelize's InjectModel
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectModel(Category) // Injecting the Category model for Sequelize
    private categoryModel: typeof Category, // Using the Sequelize model
  ) {}

  async create(createCategoryDto: CreateCategoryDto): Promise<Category> {
    const { name, description } = createCategoryDto;
    const category = await this.categoryModel.create({
      name,
      description,
    } as Category);
    return category;
  }

  async findAll(): Promise<Category[]> {
    // Find all categories using Sequelize's `findAll` method
    console.log('hii');
    return this.categoryModel.findAll();
  }

  // Use `findOne` method to fetch by ID and handle NotFoundException
  async findOne(id: number): Promise<Category> {
    const category = await this.categoryModel.findOne({
      where: { id },
    });
    if (!category) {
      throw new NotFoundException('Category not found');
    }
    return category;
  }

  async update(
    id: number,
    updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    // Find the category first
    const category = await this.findOne(id);

    // Update the category with the new data
    await category.update(updateCategoryDto);
    return category;
  }

  async remove(id: number): Promise<boolean> {
    // Find the category first
    const category = await this.findOne(id);
    if (category) {
      // Destroy the category using Sequelize's `destroy` method
      await category.destroy();
      return true;
    }
    return false;
  }
}
