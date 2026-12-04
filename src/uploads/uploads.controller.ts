import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'node:path';

@Controller('uploads')
export class UploadsController {
  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, callback) => {
          const safeName = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
          callback(null, safeName + extname(file.originalname).toLowerCase());
        },
      }),
      limits: { fileSize: 5 * 1024 * 1024 },
      fileFilter: (req, file, callback) => {
        const allowed = ['image/jpeg', 'image/png', 'application/pdf'];
        if (!allowed.includes(file.mimetype)) {
          return callback(
            new BadRequestException('File type not allowed'),
            false,
          );
        }
        callback(null, true);
      },
    }),
  )
  upload(@UploadedFile() file: Express.Multer.File) {
    if (!file) throw new BadRequestException('A file is required');
    console.log(`original name: ${file.originalname}`);
    console.log(`client reported mime type: ${file.mimetype}`);
    console.log(`size in bytes: ${file.size}`);
    console.log(`saved name: ${file.filename}`);
    console.log(`saved file path: ${file.path}`);

    return {
      message: 'File uploaded',
      filename: file.filename,
      size: file.size,
      mimetype: file.mimetype,
    };
  }
}
