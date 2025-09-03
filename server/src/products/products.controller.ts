import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  Put,
  Delete,
  UploadedFile,
  UseGuards,
} from '@nestjs/common';
import { ProductService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { Product } from './entities/product.entity'; // Sequelize Model
import { Express } from 'express'; // Ensure Express types are imported
import { AuthGuard } from 'src/guard/authentication.guard';
import { AuthorizationGuard } from 'src/guard/authorisation.guard';
import { Role } from 'src/decorators/roles.decorator';
import { ApiBearerAuth } from '@nestjs/swagger';
import {
  ApideleteProduct,
  ApiListallofProducts,
  ApiProductResponse,
  ApisingleProduct,
  ProductUpdation,
} from './products-swagger';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // Create a new product
  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @Post()
  @ApiProductResponse()
  async create(
    @Body() createProductDto: CreateProductDto,
    @UploadedFile() file: Express.Multer.File, // <-- Corrected file type
  ): Promise<Product> {
    console.log(createProductDto);

    if (file) {
      createProductDto.image = file.path; // Save file path in the DTO
    }
    return this.productService.createProduct(createProductDto);
  }

  // Get a list of products with filters

  @Get()
  @ApiListallofProducts()
  async getAll(@Query() filters: any): Promise<Product[]> {
    const { products } = await this.productService.getAllProducts(filters);
    return products;
  }

  // Get a single product by ID
  @ApisingleProduct()
  @Get(':id')
  async getById(@Param('id') id: number): Promise<Product> {
    return this.productService.getProductById(id);
  }

  // Update an existing product
  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @Put(':id')
  @ProductUpdation()
  async update(
    @Param('id') id: number,
    @Body() updateProductDto: UpdateProductDto,
    @UploadedFile() file: Express.Multer.File, // <-- Corrected file type
  ): Promise<Product> {
    if (file) {
      updateProductDto.image = file.path; // Assign uploaded file path to DTO
    }
    return this.productService.updateProduct(id, updateProductDto);
  }

  // Delete a product
  @Role(['Admin'])
  @UseGuards(AuthorizationGuard)
  @ApideleteProduct()
  @Delete(':id')
  async delete(@Param('id') id: number): Promise<void> {
    return this.productService.deleteProduct(id);
  }
}
