import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
} from '@nestjs/common';
import { ShippingsService } from './shippings.service';
import { CreateShippingDto } from './dto/create-shipping.dto';
import { UpdateShippingDto } from './dto/update-shipping.dto';
import { AuthGuard } from '../guard/authentication.guard'; // Assuming you have an AuthGuard to protect routes
import { CustomRequest } from '../interfaces/interfaces';
import { ApiBearerAuth, ApiNotFoundResponse } from '@nestjs/swagger';
import {
  ApideleteShipping,
  ApilistofAllmyAddress,
  ApiShipping,
  ApiSingleAddress,
} from './shipping-swagger';
@ApiBearerAuth()
@Controller('shippings')
@UseGuards(AuthGuard) // Protect all routes with authentication
export class ShippingsController {
  constructor(private readonly shippingsService: ShippingsService) {}

  @Post()
  @ApiShipping()
  create(
    @Req() req: CustomRequest,
    @Body() createShippingDto: CreateShippingDto,
  ) {
    return this.shippingsService.create(req, createShippingDto);
  }

  @Get()
  @ApilistofAllmyAddress()
  findAll(@Req() req: CustomRequest) {
    return this.shippingsService.findAll(req);
  }

  @Get(':id')
  @ApiSingleAddress()
  findOne(@Param('id') id: string) {
    return this.shippingsService.findOne(id);
  }

  @Patch(':id')
  @ApiShipping()
  @ApiNotFoundResponse({
    description: 'Shipping address not found',
    schema: {
      example: {
        statusCode: 404,
        message: 'Shipping address with ID rhryh not found',
        errors: 'Shipping address with ID rhryh not found',
        timestamp: '2025-02-10T11:39:47.895Z',
        path: '/shippings/rhryh',
      },
    },
  })
  update(
    @Param('id') id: string,
    @Body() updateShippingDto: UpdateShippingDto,
  ) {
    return this.shippingsService.update(id, updateShippingDto);
  }

  @Delete(':id')
  @ApideleteShipping()
  remove(@Param('id') id: string) {
    return this.shippingsService.remove(id);
  }
}
