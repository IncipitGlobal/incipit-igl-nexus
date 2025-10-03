export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "12.2.12 (cd3cf9e)"
  }
  public: {
    Tables: {
      consumer_preferences: {
        Row: {
          created_at: string
          followed_brands: string[] | null
          id: string
          interests: string[] | null
          notifications_enabled: boolean | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          followed_brands?: string[] | null
          id?: string
          interests?: string[] | null
          notifications_enabled?: boolean | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          followed_brands?: string[] | null
          id?: string
          interests?: string[] | null
          notifications_enabled?: boolean | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      farming_transactions: {
        Row: {
          amount: number
          apy_rate: number | null
          created_at: string | null
          id: string
          pool_name: string
          token: string
          transaction_type: string
          user_id: string
        }
        Insert: {
          amount: number
          apy_rate?: number | null
          created_at?: string | null
          id?: string
          pool_name: string
          token: string
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          apy_rate?: number | null
          created_at?: string | null
          id?: string
          pool_name?: string
          token?: string
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      missions: {
        Row: {
          brand: string
          category: string
          created_at: string | null
          description: string
          difficulty: string
          duration_days: number
          id: string
          is_active: boolean | null
          requirements: Json | null
          reward: number
          title: string
          updated_at: string | null
        }
        Insert: {
          brand: string
          category: string
          created_at?: string | null
          description: string
          difficulty: string
          duration_days: number
          id?: string
          is_active?: boolean | null
          requirements?: Json | null
          reward: number
          title: string
          updated_at?: string | null
        }
        Update: {
          brand?: string
          category?: string
          created_at?: string | null
          description?: string
          difficulty?: string
          duration_days?: number
          id?: string
          is_active?: boolean | null
          requirements?: Json | null
          reward?: number
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      organization_members: {
        Row: {
          id: string
          joined_at: string
          organization_id: string
          role: Database["public"]["Enums"]["organization_role"]
          user_id: string
        }
        Insert: {
          id?: string
          joined_at?: string
          organization_id: string
          role?: Database["public"]["Enums"]["organization_role"]
          user_id: string
        }
        Update: {
          id?: string
          joined_at?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["organization_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          created_by: string
          description: string | null
          id: string
          industry: string | null
          logo_url: string | null
          name: string
          team_size: string | null
          updated_at: string
          website_url: string | null
        }
        Insert: {
          created_at?: string
          created_by: string
          description?: string | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          name: string
          team_size?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string
          description?: string | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          name?: string
          team_size?: string | null
          updated_at?: string
          website_url?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string
          first_name: string | null
          id: string
          last_name: string | null
          updated_at: string
          user_role: Database["public"]["Enums"]["user_role"]
          website: string | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          id: string
          last_name?: string | null
          updated_at?: string
          user_role?: Database["public"]["Enums"]["user_role"]
          website?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          updated_at?: string
          user_role?: Database["public"]["Enums"]["user_role"]
          website?: string | null
        }
        Relationships: []
      }
      savings_transactions: {
        Row: {
          account_type: string
          amount: number
          apy_rate: number | null
          created_at: string | null
          id: string
          token: string
          transaction_type: string
          user_id: string
        }
        Insert: {
          account_type: string
          amount: number
          apy_rate?: number | null
          created_at?: string | null
          id?: string
          token: string
          transaction_type: string
          user_id: string
        }
        Update: {
          account_type?: string
          amount?: number
          apy_rate?: number | null
          created_at?: string | null
          id?: string
          token?: string
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      staking_pools: {
        Row: {
          apy_rate: number
          created_at: string
          id: string
          is_active: boolean
          is_flexible: boolean
          lock_period_days: number
          max_capacity: number | null
          max_stake_amount: number | null
          min_stake_amount: number
          name: string
          token_type: string
          total_staked: number
          updated_at: string
        }
        Insert: {
          apy_rate?: number
          created_at?: string
          id?: string
          is_active?: boolean
          is_flexible?: boolean
          lock_period_days?: number
          max_capacity?: number | null
          max_stake_amount?: number | null
          min_stake_amount?: number
          name: string
          token_type: string
          total_staked?: number
          updated_at?: string
        }
        Update: {
          apy_rate?: number
          created_at?: string
          id?: string
          is_active?: boolean
          is_flexible?: boolean
          lock_period_days?: number
          max_capacity?: number | null
          max_stake_amount?: number | null
          min_stake_amount?: number
          name?: string
          token_type?: string
          total_staked?: number
          updated_at?: string
        }
        Relationships: []
      }
      staking_referrals: {
        Row: {
          created_at: string
          id: string
          is_claimed: boolean
          referee_id: string
          referral_reward: number
          referrer_id: string
          stake_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          is_claimed?: boolean
          referee_id: string
          referral_reward: number
          referrer_id: string
          stake_id: string
        }
        Update: {
          created_at?: string
          id?: string
          is_claimed?: boolean
          referee_id?: string
          referral_reward?: number
          referrer_id?: string
          stake_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "staking_referrals_stake_id_fkey"
            columns: ["stake_id"]
            isOneToOne: false
            referencedRelation: "user_stakes"
            referencedColumns: ["id"]
          },
        ]
      }
      staking_rewards: {
        Row: {
          claimed_at: string | null
          created_at: string
          id: string
          is_claimed: boolean
          pool_id: string
          reward_amount: number
          reward_date: string
          stake_id: string
          user_id: string
        }
        Insert: {
          claimed_at?: string | null
          created_at?: string
          id?: string
          is_claimed?: boolean
          pool_id: string
          reward_amount: number
          reward_date?: string
          stake_id: string
          user_id: string
        }
        Update: {
          claimed_at?: string | null
          created_at?: string
          id?: string
          is_claimed?: boolean
          pool_id?: string
          reward_amount?: number
          reward_date?: string
          stake_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "staking_rewards_pool_id_fkey"
            columns: ["pool_id"]
            isOneToOne: false
            referencedRelation: "staking_pools"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "staking_rewards_stake_id_fkey"
            columns: ["stake_id"]
            isOneToOne: false
            referencedRelation: "user_stakes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_invitations: {
        Row: {
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          organization_id: string
          role: Database["public"]["Enums"]["organization_role"]
          status: Database["public"]["Enums"]["invitation_status"]
          token: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          email: string
          expires_at: string
          id?: string
          invited_by: string
          organization_id: string
          role?: Database["public"]["Enums"]["organization_role"]
          status?: Database["public"]["Enums"]["invitation_status"]
          token: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["organization_role"]
          status?: Database["public"]["Enums"]["invitation_status"]
          token?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_invitations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      user_missions: {
        Row: {
          completed_at: string | null
          created_at: string | null
          id: string
          mission_id: string
          progress: number | null
          reward_claimed: boolean | null
          started_at: string | null
          status: string
          user_id: string
        }
        Insert: {
          completed_at?: string | null
          created_at?: string | null
          id?: string
          mission_id: string
          progress?: number | null
          reward_claimed?: boolean | null
          started_at?: string | null
          status: string
          user_id: string
        }
        Update: {
          completed_at?: string | null
          created_at?: string | null
          id?: string
          mission_id?: string
          progress?: number | null
          reward_claimed?: boolean | null
          started_at?: string | null
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_missions_mission_id_fkey"
            columns: ["mission_id"]
            isOneToOne: false
            referencedRelation: "missions"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_stakes: {
        Row: {
          amount: number
          created_at: string
          id: string
          is_active: boolean
          last_reward_calculated: string | null
          lock_until: string | null
          pool_id: string
          staked_at: string
          total_rewards_earned: number
          unstaked_at: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          id?: string
          is_active?: boolean
          last_reward_calculated?: string | null
          lock_until?: string | null
          pool_id: string
          staked_at?: string
          total_rewards_earned?: number
          unstaked_at?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          id?: string
          is_active?: boolean
          last_reward_calculated?: string | null
          lock_until?: string | null
          pool_id?: string
          staked_at?: string
          total_rewards_earned?: number
          unstaked_at?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_stakes_pool_id_fkey"
            columns: ["pool_id"]
            isOneToOne: false
            referencedRelation: "staking_pools"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      calculate_daily_rewards: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_staking_leaderboard: {
        Args: { limit_count?: number }
        Returns: {
          active_stakes: number
          total_rewards: number
          total_staked: number
          user_id: string
        }[]
      }
      has_app_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["user_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_organization_member: {
        Args: { _org_id: string; _user_id: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      invitation_status: "pending" | "accepted" | "rejected" | "expired"
      organization_role:
        | "owner"
        | "admin"
        | "marketing"
        | "legal"
        | "project_manager"
        | "content_creator"
        | "member"
      user_role: "professional" | "consumer" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      invitation_status: ["pending", "accepted", "rejected", "expired"],
      organization_role: [
        "owner",
        "admin",
        "marketing",
        "legal",
        "project_manager",
        "content_creator",
        "member",
      ],
      user_role: ["professional", "consumer", "admin"],
    },
  },
} as const
