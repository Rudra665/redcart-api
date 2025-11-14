/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { SupabaseService } from 'src/shared/supabaseDB/supabase.services';
import { CreateCategoryDto } from './dto/create-category.dto';
import { Category } from './entity/category.entity';
import { UpdateCategoryDto } from './dto/update-category.dto';

@Injectable()
export class CategoryService {
  constructor(private readonly supabase: SupabaseService) {}

  async createCategory(dto: CreateCategoryDto): Promise<Category> {
    const { data, error } = await this.supabase.client
      .from('category')
      .insert([dto]) // Insert expects an array
      .select()
      .single(); // Return a single inserted row

    if (error) {
      throw new Error(`Error creating category: ${error.message}`);
    }
    if (!data) {
      throw new Error('Category creation failed: No data returned.');
    }
    return data as Category;
  }

  async getAllCategories(): Promise<Category[]> {
    const { data, error } = await this.supabase.client
      .from('category')
      .select('*');

    if (error) {
      throw new Error(`Error fetching category: ${error.message}`);
    }
    return data as Category[];
  }

  async getCategoryById(id: string): Promise<Category | null> {
    const { data, error } = await this.supabase.client
      .from('category')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(`Error fetching category: ${error.message}`);
    }
    return data as Category | null;
  }

  async updateCategory(id: string, dto: UpdateCategoryDto): Promise<Category> {
    const { data, error } = await this.supabase.client
      .from('category')
      .update(dto)
      .eq('id', id)
      .select()
      .single(); // Return the updated row

    if (error) {
      throw new Error(`Error updating category: ${error.message}`);
    }
    if (!data) {
      throw new Error('Category update failed: No data returned.');
    }
    return data as Category;
  }

  async deleteCategory(id: string): Promise<void> {
    const { error } = await this.supabase.client
      .from('category')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(`Error deleting category: ${error.message}`);
    }
  }
}
