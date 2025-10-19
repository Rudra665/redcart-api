import { Injectable } from '@nestjs/common';
import { createClient, SupabaseClient } from '@supabase/supabase-js';

@Injectable()
export class SupabaseService {
  private supabaseURL: string = process.env.SUPABASE_URL;
  private supabaseAnonKey: string = process.env.SUPABASE_ANON_KEY;
  constructor(supabaseURL: string, supabaseAnonKey: string) {
    this.supabase = createClient(supabaseURL, supabaseAnonKey);
  }

  getClient(): SupabaseClient {
    return this.supabase;
  }

  async signUp(email: string, password: string) {
    return this.supabase.auth.signUp({ email, password });
  }

  async signIn(email: string, password: string) {
    return this.supabase.auth.signInWithPassword({ email, password });
  }

  async getUser(token: string) {
    return this.supabase.auth.getUser(token);
  }
}
