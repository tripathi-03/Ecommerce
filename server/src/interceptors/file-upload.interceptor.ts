/* eslint-disable */
import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { Observable } from 'rxjs';

// Allowed file types
const allowedFileTypes = ['.jpg', '.jpeg', '.png'];

// File size limit (in bytes) => 10MB
const MAX_FILE_SIZE = 10 * 1024 * 1024;

@Injectable()
export class FileUploadInterceptor implements NestInterceptor {
  // Multer options with file validation
  private static multerOptions = {
    storage: diskStorage({
      destination: './uploads',
      filename: (req, file, cb) => {
        const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
        cb(null, `${uniqueSuffix}${extname(file.originalname)}`);
      },
    }),

    // File size limit
    limits: {
      fileSize: MAX_FILE_SIZE, // 10MB limit
    },

    // File filter for only JPG & PNG
    fileFilter: (req, file, cb) => {
      const fileExt = extname(file.originalname).toLowerCase();
      if (!allowedFileTypes.includes(fileExt)) {
        return cb(new Error('Only .jpg and .png files are allowed'), false);
      }
      cb(null, true);
    },
  };

  // Static method to apply the interceptor with these options
  static upload(fieldName: string) {
    return FileInterceptor(fieldName, FileUploadInterceptor.multerOptions);
  }

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle();
  }
}
