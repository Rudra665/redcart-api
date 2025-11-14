import { Optional } from '@nestjs/common';
import { IsString, IsBoolean, IsOptional } from 'class-validator';

export class AddressDto {
  @IsOptional()
  addressId?: string;

  @IsString()
  @Optional()
  name: string;

  @IsString()
  street: string;

  @IsString()
  city: string;

  @IsString()
  state: string;

  @IsString()
  zipCode: string;

  @IsString()
  country: string;

  @IsBoolean()
  @Optional()
  isDefault: boolean;
}
