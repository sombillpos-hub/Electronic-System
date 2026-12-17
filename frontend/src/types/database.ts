/**
 * Placeholder typed Supabase Database interface.
 * Regenerate from your live/local Supabase schema using:
 *   npm run db:types
 */
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      branches: {
        Row: {
          id: string;
          code: string;
          name: string;
          city: string;
          address: string | null;
          phone: string | null;
          is_main: boolean;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['branches']['Row'], 'id' | 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['branches']['Insert']>;
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          full_name: string;
          email: string;
          phone: string | null;
          role: 'manager' | 'cashier' | 'sales_person';
          branch_id: string | null;
          avatar_url: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>;
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      user_role: 'manager' | 'cashier' | 'sales_person';
      sale_channel: 'retail' | 'wholesale';
      customer_type: 'retail' | 'wholesale';
      product_status: 'active' | 'inactive' | 'discontinued' | 'out_of_stock';
      payment_status: 'unpaid' | 'partial' | 'paid' | 'refunded';
      payment_method: 'cash' | 'zaad' | 'edahab' | 'bank_transfer' | 'credit';
    };
    CompositeTypes: Record<string, never>;
  };
}
