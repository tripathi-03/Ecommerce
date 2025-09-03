import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Put,
  UseGuards,
} from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { Category } from './entities/category.entity';
import { AuthGuard } from 'src/guard/authentication.guard';
import { Role } from 'src/decorators/roles.decorator';
import { AuthorizationGuard } from 'src/guard/authorisation.guard';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import {
  ApiDeleteCategory,
  ApiGetAllCategory,
  ApiGetSingleCategory,
  ApiUpdateCategory,
  CategoryResponseApi,
} from './categoty-swagger';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @CategoryResponseApi()
  @Post()
  async create(
    @Body() createCategoryDto: CreateCategoryDto,
  ): Promise<Category> {
    return this.categoriesService.create(createCategoryDto);
  }

  @ApiGetAllCategory()
  @Get()
  async findAll(): Promise<Category[]> {
    return this.categoriesService.findAll();
  }

  @ApiGetSingleCategory()
  @Get(':id')
  async findOne(@Param('id') id: number): Promise<Category> {
    return this.categoriesService.findOne(id);
  }
  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @ApiBody({
    description: 'Update the Category',
    type: UpdateCategoryDto,
  })
  @ApiUpdateCategory()
  @Put(':id')
  async update(
    @Param('id') id: number,
    @Body() updateCategoryDto: UpdateCategoryDto,
  ): Promise<Category> {
    return this.categoriesService.update(id, updateCategoryDto);
  }
  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @ApiDeleteCategory()
  @Delete(':id')
  async remove(@Param('id') id: number): Promise<{ message: string }> {
    const category = await this.categoriesService.remove(id);
    if (!category) {
      return { message: 'Error in  deleting  Category' };
    }
    return { message: 'Category deleted Successfully' };
  }
}
