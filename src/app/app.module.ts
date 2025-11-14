import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { R2Module } from '../shared/cloudflare/cloudflareR2.module';
import { SupabaseModule } from '../shared/supabaseDB/supabase.module';
import { UsersModule } from 'src/modules/users/users.module';
import { ProductModule } from 'src/modules/products/product.module';
import { CategoryModule } from 'src/modules/category/category.module';
@Module({
  imports: [
    R2Module,
    SupabaseModule,
    UsersModule,
    ProductModule,
    CategoryModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
