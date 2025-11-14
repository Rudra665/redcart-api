import {
  IsString,
  IsNumber,
  IsOptional,
  IsArray,
  ArrayNotEmpty,
} from 'class-validator';

export class CreateProductDto {
  @IsString()
  name: string;

  @IsNumber()
  price: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  colours: string[];

  @IsArray()
  @ArrayNotEmpty()
  @IsString({ each: true })
  sizes: string[];

  @IsOptional()
  @IsNumber()
  stock?: number;

  @IsArray()
  @ArrayNotEmpty()
  imageUrl: string;

  @IsNumber()
  rating: number;

  @IsArray()
  @ArrayNotEmpty()
  category: string[];
}
