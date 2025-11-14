/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { SupabaseService } from 'src/shared/supabaseDB/supabase.services';
import { CreateProductDto } from './dtos/create-products.dto';
import { UpdateProductDto } from './dtos/update-products.dto';
import { Product } from './entity/product.entity';

@Injectable()
export class ProductService {
  constructor(private readonly supabaseService: SupabaseService) {}

  async createProduct(dto: CreateProductDto): Promise<Product> {
    const { data, error } = await this.supabaseService.client
      .from('products')
      .insert([dto])
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  async getProductById(id: string): Promise<Product> {
    const { data, error } = await this.supabaseService.client
      .from('products')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !data) throw new Error(error?.message ?? 'Product not found');
    return data;
  }

  async findAll(): Promise<Product[]> {
    const { data, error } = await this.supabaseService.client
      .from('products')
      .select('*');

    if (error || !data)
      throw new Error(error?.message ?? 'Failed to fetch products');
    return data;
  }

  async update(
    id: string,
    updateProductDto: UpdateProductDto,
  ): Promise<Product> {
    const { data, error } = await this.supabaseService.client
      .from('products')
      .update(updateProductDto)
      .eq('id', id)
      .select('*')
      .single();

    if (error || !data)
      throw new Error(error?.message ?? 'Failed to update product');
    return data;
  }

  async remove(id: string): Promise<void> {
    const { error } = await this.supabaseService.client
      .from('products')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
  }
}
