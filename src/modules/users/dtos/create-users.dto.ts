/* eslint-disable @typescript-eslint/no-unused-vars */
import { IsEmail, IsString, IsArray, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { AddressDto } from './address.dto';

export class CreateUserDto {
  @IsEmail()
  email: string;

  @IsString()
  username: string;

  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsString()
  profilePictureUrl: string;

  @IsString()
  accountStatus: string;

  @IsString()
  role: string;

  @IsArray()
  permissions: string[];

  @Type(() => AddressDto)
  address: AddressDto;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => AddressDto)
  shippingAddresses: AddressDto[];
}
