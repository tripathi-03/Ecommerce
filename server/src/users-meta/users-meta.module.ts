import { Module } from '@nestjs/common';
import { UsersMetaService } from './users-meta.service';
import { SequelizeModule } from '@nestjs/sequelize';
import { UsersMetaController } from './users-meta.controller';
import { UsersMeta } from './entities/users-meta.table';

@Module({
  imports: [SequelizeModule.forFeature([UsersMeta])],
  controllers: [UsersMetaController],
  providers: [UsersMetaService],
})
export class UsersMetaModule {}
