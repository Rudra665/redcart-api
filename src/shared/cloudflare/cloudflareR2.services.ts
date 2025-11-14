// src/r2/r2.service.ts
import { Injectable } from '@nestjs/common';
import {
  S3Client,
  PutObjectCommand,
  GetObjectCommand,
  DeleteObjectCommand,
  ListObjectsV2Command,
} from '@aws-sdk/client-s3';
import { ConfigService } from '@nestjs/config';
import { Readable } from 'stream';

@Injectable()
export class R2Service {
  private s3: S3Client;
  private bucket: string;

  constructor(private readonly configService: ConfigService) {
    this.s3 = new S3Client({
      region: 'auto',
      endpoint: this.configService.get<string>('R2_ENDPOINT') || '',
      credentials: {
        accessKeyId: this.configService.get<string>('R2_ACCESS_KEY_ID') || '',
        secretAccessKey:
          this.configService.get<string>('R2_SECRET_ACCESS_KEY') || '',
      },
    });
    this.bucket = this.configService.get<string>('R2_BUCKET') || '';
  }

  async uploadFile(file: Express.Multer.File) {
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: file.originalname,
      Body: file.buffer,
      ContentType: file.mimetype,
    });
    await this.s3.send(command);
    return { message: 'File uploaded successfully', key: file.originalname };
  }

  async listFiles() {
    const command = new ListObjectsV2Command({ Bucket: this.bucket });
    const data = await this.s3.send(command);
    return data.Contents || [];
  }

  async getFile(key: string) {
    const command = new GetObjectCommand({ Bucket: this.bucket, Key: key });
    const data = await this.s3.send(command);
    return data.Body as Readable;
  }

  async deleteFile(key: string) {
    const command = new DeleteObjectCommand({ Bucket: this.bucket, Key: key });
    await this.s3.send(command);
    return { message: 'File deleted successfully', key };
  }
}
