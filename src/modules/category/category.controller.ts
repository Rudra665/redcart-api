import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
} from '@nestjs/common';
import { CategoryService } from './category.service';
import { CreateCategoryDto } from './dto/create-category.dto';

@Controller('category')
export class CategoryController {
  // Controller methods would go here
  constructor(private readonly categoryService: CategoryService) {}
  @Post()
  createCategory(@Body() dto: CreateCategoryDto) {
    return this.categoryService.createCategory(dto);
  }
  @Get(':id')
  getCategoryById(@Param('id') id: string) {
    return this.categoryService.getCategoryById(id);
  }
  @Patch(':id')
  updateCategory(@Param('id') id: string, @Body() dto: CreateCategoryDto) {
    return this.categoryService.updateCategory(id, dto);
  }
  @Get()
  getAllCategories() {
    return this.categoryService.getAllCategories();
  }
  @Delete(':id')
  deleteCategory(@Param('id') id: string) {
    return this.categoryService.deleteCategory(id);
  }
}
