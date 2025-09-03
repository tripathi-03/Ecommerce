import {
  Controller,
  Get,
  Post,
  Body,
  Req,
  UseGuards,
  UploadedFile,
  UseInterceptors,
  Patch,
} from '@nestjs/common';
import { UsersMetaService } from './users-meta.service';
import { CreateUsersMetaDto } from './dto/create-users-meta.dto';
import { UpdateUsersMetaDto } from './dto/update-users-meta.dto';
import { AuthGuard } from 'src/guard/authentication.guard';
import { CustomRequest } from 'src/interfaces/interfaces';
import { Express } from 'express';
import { ApiBearerAuth, ApiConsumes } from '@nestjs/swagger';
import {
  ApiUserMetaBody,
  ApiUserMetaOkResponse,
  ApiUserMetaResponse,
} from './users-meta.swagger';
import { FileInterceptor } from '@nestjs/platform-express';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('users-meta')
export class UsersMetaController {
  constructor(private readonly usersMetaService: UsersMetaService) {}

  @Post()
  @ApiUserMetaResponse()
  @ApiUserMetaBody()
  async create(
    @Req() request: CustomRequest,
    @Body() createUsersMetaDto: CreateUsersMetaDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.usersMetaService.create(request, createUsersMetaDto, file);
  }
  @ApiUserMetaOkResponse()
  @Get('current')
  findOne(@Req() request: Request) {
    return this.usersMetaService.findOne(request);
  }

  @Patch('update-meta')
  @ApiUserMetaBody()
  @ApiConsumes('multipart/form-data')
  update(
    @Req() request: Request,
    @Body() updateUsersMetaDto: UpdateUsersMetaDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    console.log(file);
    return this.usersMetaService.update(request, updateUsersMetaDto, file);
  }
}
