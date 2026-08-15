import { createClient, SupabaseClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || 'https://placeholder-url.supabase.co';
const supabaseKey = process.env.SUPABASE_ANON_KEY || 'placeholder-key';

export class SupabaseDataSource {
  private client: SupabaseClient;

  constructor() {
    this.client = createClient(supabaseUrl, supabaseKey);
  }

  getClient() {
    return this.client;
  }

  async signInWithPassword(email: string, passwordPlain: string) {
    return await this.client.auth.signInWithPassword({
      email,
      password: passwordPlain,
    });
  }
}

export const supabaseDataSource = new SupabaseDataSource();
