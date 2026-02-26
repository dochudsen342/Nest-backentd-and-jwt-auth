import { Module } from '@nestjs/common';
import { FilesService } from './files.service';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  providers: [FilesService],
  exports: [FilesService]
})
export class FilesModule { }
