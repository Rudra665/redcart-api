/* eslint-disable @typescript-eslint/no-unsafe-return */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Injectable, NotFoundException } from '@nestjs/common';
import { User } from './entity/user.entity';
import { CreateUserDto } from './dtos/create-users.dto';
import { UpdateUserDto } from './dtos/update-users.dto';
import { SupabaseService } from 'src/shared/supabaseDB/supabase.services';

@Injectable()
export class UsersService {
  constructor(private readonly supabase: SupabaseService) {}

  async create(dto: CreateUserDto) {
    const { data, error } = await this.supabase.client
      .from('users')
      .insert([dto])
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async findAll() {
    const { data, error } = await this.supabase.client
      .from('users')
      .select('*');
    if (error) throw error;
    return data;
  }

  async findOne(id: number) {
    const { data, error } = await this.supabase.client
      .from('users')
      .select('*')
      .eq('userId', id)
      .single();
    if (error || !data) throw new NotFoundException(`User ${id} not found`);
    return data;
  }

  async update(id: number, dto: UpdateUserDto) {
    const { data, error } = await this.supabase.client
      .from('users')
      .update(dto)
      .eq('userId', id)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  async remove(id: number) {
    const { error } = await this.supabase.client
      .from('users')
      .delete()
      .eq('userId', id);
    if (error) throw error;
  }

  /**
   * Add an item to the user’s wishlist
   */
  async addToWishlist(
    userId: number,
    product: { productId: string; productName: string },
  ): Promise<User> {
    const user = await this.findOne(userId);

    user.wishlist.push({
      id: `wish_${Date.now()}`,
      productId: product.productId,
      productName: product.productName,
      addedDate: new Date(),
      user,
    });

    const { data, error } = await this.supabase.client
      .from('users')
      .update({
        wishlist: user.wishlist,
      })
      .eq('userId', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  /**
   * Log user activity (login, offer creation, etc.)
   */
  async logActivity(
    userId: number,
    activity: { type: string; details?: string; ip?: string },
  ): Promise<User> {
    const user = await this.findOne(userId);

    const newActivity = {
      activityId: `act_${Date.now()}`,
      type: activity.type,
      timestamp: new Date().toISOString(),
      details: activity.details,
      ip: activity.ip,
    };

    user.activityLog = [...(user.activityLog || []), newActivity];
    const { data, error } = await this.supabase.client
      .from('users')
      .update({ activityLog: user.activityLog })
      .eq('userId', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }

  /**
   * Toggle dashboard permission (for admin use)
   */
  async updateDashboardAccess(
    userId: number,
    access: { sections?: string[]; restrictedActions?: string[] },
  ): Promise<User> {
    const user = await this.findOne(userId);
    user.dashboardAccess = {
      ...user.dashboardAccess,
      ...access,
    };
    const { data, error } = await this.supabase.client
      .from('users')
      .update({ dashboardAccess: user?.dashboardAccess })
      .eq('userId', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  }
}
