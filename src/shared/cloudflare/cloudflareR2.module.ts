// src/cloudflare/cloudflareR2.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { R2Service } from './cloudflareR2.services';
import { R2Controller } from './cloudflareR2.controller';

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [R2Controller],
  providers: [R2Service],
})
export class R2Module {}
