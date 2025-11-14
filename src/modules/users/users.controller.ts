/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
// import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { UsersService } from './users.service';
import { CreateUserDto } from './dtos/create-users.dto';
import { UpdateUserDto } from './dtos/update-users.dto';

// @ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  // Create a new user
  @Post()
  // @ApiOperation({ summary: 'Create a new user' })
  // @ApiResponse({ status: 201, description: 'User created successfully' })
  async create(@Body() createUserDto: CreateUserDto) {
    return this.usersService.create(createUserDto);
  }

  // Get all users
  @Get()
  // @ApiOperation({ summary: 'Get all users' })
  async findAll() {
    return this.usersService.findAll();
  }

  // Get user by ID
  @Get(':id')
  // @ApiOperation({ summary: 'Get a user by ID' })
  async findOne(@Param('id') id: number) {
    return this.usersService.findOne(id);
  }

  // Update user
  @Patch(':id')
  // @ApiOperation({ summary: 'Update user details' })
  async update(@Param('id') id: number, @Body() updateUserDto: UpdateUserDto) {
    return this.usersService.update(id, updateUserDto);
  }

  // Delete user
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  // @ApiOperation({ summary: 'Delete a user' })
  async remove(@Param('id') id: number) {
    await this.usersService.remove(id);
  }

  // Add to wishlist
  @Post(':id/wishlist')
  // @ApiOperation({ summary: 'Add a product to user wishlist' })
  async addToWishlist(
    @Param('id') id: number,
    @Body() body: { productId: string; productName: string },
  ) {
    return this.usersService.addToWishlist(id, body);
  }

  // Log user activity
  @Post(':id/activity')
  // @ApiOperation({ summary: 'Log user activity' })
  async logActivity(
    @Param('id') id: number,
    @Body() activity: { type: string; details?: string; ip?: string },
  ) {
    return this.usersService.logActivity(id, activity);
  }

  // Update dashboard access
  @Patch(':id/dashboard-access')
  // @ApiOperation({ summary: 'Update dashboard access permissions' })
  async updateDashboardAccess(
    @Param('id') id: number,
    @Body() body: { sections?: string[]; restrictedActions?: string[] },
  ) {
    return this.usersService.updateDashboardAccess(id, body);
  }
}
