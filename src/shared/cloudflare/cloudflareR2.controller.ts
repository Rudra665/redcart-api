// src/r2/r2.controller.ts
import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  UploadedFile,
  UseInterceptors,
  Res,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { R2Service } from './cloudflareR2.services';

@Controller('files')
export class R2Controller {
  constructor(private readonly r2Service: R2Service) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  upload(@UploadedFile() file: Express.Multer.File) {
    return this.r2Service.uploadFile(file);
  }

  @Get()
  list() {
    return this.r2Service.listFiles();
  }

  @Get(':key')
  async getFile(@Param('key') key: string, @Res() res: Response) {
    const fileStream = await this.r2Service.getFile(key);
    fileStream.pipe(res);
  }

  @Delete(':key')
  delete(@Param('key') key: string) {
    return this.r2Service.deleteFile(key);
  }
}
export { R2Service };
