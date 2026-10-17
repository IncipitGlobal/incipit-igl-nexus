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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      agreements: {
        Row: {
          agreement_type: string
          counterparty_email: string | null
          counterparty_name: string | null
          created_at: string
          currency: string | null
          end_date: string | null
          id: string
          ip_asset_ids: string[] | null
          start_date: string | null
          status: string
          terms: Json | null
          title: string
          total_value: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          agreement_type: string
          counterparty_email?: string | null
          counterparty_name?: string | null
          created_at?: string
          currency?: string | null
          end_date?: string | null
          id?: string
          ip_asset_ids?: string[] | null
          start_date?: string | null
          status?: string
          terms?: Json | null
          title: string
          total_value?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          agreement_type?: string
          counterparty_email?: string | null
          counterparty_name?: string | null
          created_at?: string
          currency?: string | null
          end_date?: string | null
          id?: string
          ip_asset_ids?: string[] | null
          start_date?: string | null
          status?: string
          terms?: Json | null
          title?: string
          total_value?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      ai_analyses: {
        Row: {
          analysis_result: Json
          analysis_type: string
          created_at: string
          id: string
          target_id: string | null
          target_type: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          analysis_result?: Json
          analysis_type: string
          created_at?: string
          id?: string
          target_id?: string | null
          target_type?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          analysis_result?: Json
          analysis_type?: string
          created_at?: string
          id?: string
          target_id?: string | null
          target_type?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      article_audit_log: {
        Row: {
          action: string
          actor_email: string | null
          actor_id: string | null
          article_id: string | null
          created_at: string
          effective_published_at: string | null
          entity_type: string
          id: string
          ip_asset_id: string | null
          metadata: Json | null
          new_status: string | null
          notes: string | null
          previous_status: string | null
          scheduled_at: string | null
        }
        Insert: {
          action: string
          actor_email?: string | null
          actor_id?: string | null
          article_id?: string | null
          created_at?: string
          effective_published_at?: string | null
          entity_type?: string
          id?: string
          ip_asset_id?: string | null
          metadata?: Json | null
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          scheduled_at?: string | null
        }
        Update: {
          action?: string
          actor_email?: string | null
          actor_id?: string | null
          article_id?: string | null
          created_at?: string
          effective_published_at?: string | null
          entity_type?: string
          id?: string
          ip_asset_id?: string | null
          metadata?: Json | null
          new_status?: string | null
          notes?: string | null
          previous_status?: string | null
          scheduled_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "article_audit_log_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "content_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_rules: {
        Row: {
          action_config: Json
          action_type: string
          created_at: string
          description: string | null
          id: string
          is_active: boolean
          last_triggered_at: string | null
          name: string
          trigger_config: Json
          trigger_type: string
          updated_at: string
          user_id: string
        }
        Insert: {
          action_config?: Json
          action_type: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          name: string
          trigger_config?: Json
          trigger_type: string
          updated_at?: string
          user_id: string
        }
        Update: {
          action_config?: Json
          action_type?: string
          created_at?: string
          description?: string | null
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          name?: string
          trigger_config?: Json
          trigger_type?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      co_branding_messages: {
        Row: {
          ai_generated: boolean | null
          created_at: string
          id: string
          message: string
          metadata: Json | null
          sent_at: string | null
          status: string
          subject: string
          target_user_id: string | null
          user_id: string
        }
        Insert: {
          ai_generated?: boolean | null
          created_at?: string
          id?: string
          message: string
          metadata?: Json | null
          sent_at?: string | null
          status?: string
          subject: string
          target_user_id?: string | null
          user_id: string
        }
        Update: {
          ai_generated?: boolean | null
          created_at?: string
          id?: string
          message?: string
          metadata?: Json | null
          sent_at?: string | null
          status?: string
          subject?: string
          target_user_id?: string | null
          user_id?: string
        }
        Relationships: []
      }
      content_analytics: {
        Row: {
          article_id: string
          country: string | null
          created_at: string
          device_type: string | null
          event_type: string
          id: string
          metadata: Json | null
          referrer: string | null
          session_id: string | null
          user_id: string | null
        }
        Insert: {
          article_id: string
          country?: string | null
          created_at?: string
          device_type?: string | null
          event_type: string
          id?: string
          metadata?: Json | null
          referrer?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Update: {
          article_id?: string
          country?: string | null
          created_at?: string
          device_type?: string | null
          event_type?: string
          id?: string
          metadata?: Json | null
          referrer?: string | null
          session_id?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_analytics_article_id_fkey"
            columns: ["article_id"]
            isOneToOne: false
            referencedRelation: "content_articles"
            referencedColumns: ["id"]
          },
        ]
      }
      content_articles: {
        Row: {
          ai_prompt: string | null
          author_id: string | null
          author_name: string | null
          categories: string[] | null
          content: string | null
          created_at: string
          featured_image_url: string | null
          id: string
          image_height: number | null
          image_mime_type: string | null
          image_width: number | null
          is_ai_generated: boolean | null
          metadata: Json | null
          original_url: string | null
          published_at: string | null
          scheduled_at: string | null
          share_count: number | null
          slug: string | null
          source_id: string | null
          status: Database["public"]["Enums"]["content_status"]
          summary: string | null
          tags: string[] | null
          title: string
          updated_at: string
          view_count: number | null
        }
        Insert: {
          ai_prompt?: string | null
          author_id?: string | null
          author_name?: string | null
          categories?: string[] | null
          content?: string | null
          created_at?: string
          featured_image_url?: string | null
          id?: string
          image_height?: number | null
          image_mime_type?: string | null
          image_width?: number | null
          is_ai_generated?: boolean | null
          metadata?: Json | null
          original_url?: string | null
          published_at?: string | null
          scheduled_at?: string | null
          share_count?: number | null
          slug?: string | null
          source_id?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          summary?: string | null
          tags?: string[] | null
          title: string
          updated_at?: string
          view_count?: number | null
        }
        Update: {
          ai_prompt?: string | null
          author_id?: string | null
          author_name?: string | null
          categories?: string[] | null
          content?: string | null
          created_at?: string
          featured_image_url?: string | null
          id?: string
          image_height?: number | null
          image_mime_type?: string | null
          image_width?: number | null
          is_ai_generated?: boolean | null
          metadata?: Json | null
          original_url?: string | null
          published_at?: string | null
          scheduled_at?: string | null
          share_count?: number | null
          slug?: string | null
          source_id?: string | null
          status?: Database["public"]["Enums"]["content_status"]
          summary?: string | null
          tags?: string[] | null
          title?: string
          updated_at?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "content_articles_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "content_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      content_scrape_jobs: {
        Row: {
          articles_found: number | null
          articles_saved: number | null
          completed_at: string | null
          created_at: string
          error_message: string | null
          id: string
          metadata: Json | null
          source_id: string | null
          started_at: string | null
          status: string
        }
        Insert: {
          articles_found?: number | null
          articles_saved?: number | null
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          source_id?: string | null
          started_at?: string | null
          status?: string
        }
        Update: {
          articles_found?: number | null
          articles_saved?: number | null
          completed_at?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          source_id?: string | null
          started_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_scrape_jobs_source_id_fkey"
            columns: ["source_id"]
            isOneToOne: false
            referencedRelation: "content_sources"
            referencedColumns: ["id"]
          },
        ]
      }
      content_sources: {
        Row: {
          categories: string[] | null
          created_at: string
          id: string
          is_active: boolean
          last_scraped_at: string | null
          metadata: Json | null
          name: string
          scrape_frequency_hours: number | null
          source_type: Database["public"]["Enums"]["content_source_type"]
          updated_at: string
          url: string | null
        }
        Insert: {
          categories?: string[] | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_scraped_at?: string | null
          metadata?: Json | null
          name: string
          scrape_frequency_hours?: number | null
          source_type?: Database["public"]["Enums"]["content_source_type"]
          updated_at?: string
          url?: string | null
        }
        Update: {
          categories?: string[] | null
          created_at?: string
          id?: string
          is_active?: boolean
          last_scraped_at?: string | null
          metadata?: Json | null
          name?: string
          scrape_frequency_hours?: number | null
          source_type?: Database["public"]["Enums"]["content_source_type"]
          updated_at?: string
          url?: string | null
        }
        Relationships: []
      }
      email_queue: {
        Row: {
          body: string
          created_at: string
          error_message: string | null
          id: string
          metadata: Json | null
          recipient_email: string
          scheduled_at: string | null
          sent_at: string | null
          status: string
          subject: string
          template_type: string | null
          user_id: string
        }
        Insert: {
          body: string
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject: string
          template_type?: string | null
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          error_message?: string | null
          id?: string
          metadata?: Json | null
          recipient_email?: string
          scheduled_at?: string | null
          sent_at?: string | null
          status?: string
          subject?: string
          template_type?: string | null
          user_id?: string
        }
        Relationships: []
      }
      factory_profiles: {
        Row: {
          address: string | null
          certifications: string[] | null
          city: string | null
          country: string | null
          created_at: string
          factory_name: string
          factory_website: string | null
          id: string
          manufacturing_capabilities: string[] | null
          production_capacity: string | null
          tax_id: string | null
          updated_at: string
          user_id: string
          verified: boolean | null
        }
        Insert: {
          address?: string | null
          certifications?: string[] | null
          city?: string | null
          country?: string | null
          created_at?: string
          factory_name: string
          factory_website?: string | null
          id?: string
          manufacturing_capabilities?: string[] | null
          production_capacity?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id: string
          verified?: boolean | null
        }
        Update: {
          address?: string | null
          certifications?: string[] | null
          city?: string | null
          country?: string | null
          created_at?: string
          factory_name?: string
          factory_website?: string | null
          id?: string
          manufacturing_capabilities?: string[] | null
          production_capacity?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      ip_asset_files: {
        Row: {
          created_at: string
          file_name: string
          file_size: number
          file_type: string
          id: string
          ip_asset_id: string
          storage_path: string
          uploaded_by: string
        }
        Insert: {
          created_at?: string
          file_name: string
          file_size: number
          file_type: string
          id?: string
          ip_asset_id: string
          storage_path: string
          uploaded_by: string
        }
        Update: {
          created_at?: string
          file_name?: string
          file_size?: number
          file_type?: string
          id?: string
          ip_asset_id?: string
          storage_path?: string
          uploaded_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "ip_asset_files_ip_asset_id_fkey"
            columns: ["ip_asset_id"]
            isOneToOne: false
            referencedRelation: "ip_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      ip_assets: {
        Row: {
          categories: string[] | null
          created_at: string
          description: string | null
          expiration_date: string | null
          id: string
          ip_type: string
          is_public: boolean | null
          jurisdiction: string | null
          metadata: Json | null
          owner_id: string
          registration_date: string | null
          registration_number: string | null
          status: string
          tags: string[] | null
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        Insert: {
          categories?: string[] | null
          created_at?: string
          description?: string | null
          expiration_date?: string | null
          id?: string
          ip_type: string
          is_public?: boolean | null
          jurisdiction?: string | null
          metadata?: Json | null
          owner_id: string
          registration_date?: string | null
          registration_number?: string | null
          status?: string
          tags?: string[] | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          categories?: string[] | null
          created_at?: string
          description?: string | null
          expiration_date?: string | null
          id?: string
          ip_type?: string
          is_public?: boolean | null
          jurisdiction?: string | null
          metadata?: Json | null
          owner_id?: string
          registration_date?: string | null
          registration_number?: string | null
          status?: string
          tags?: string[] | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      ip_verifications: {
        Row: {
          created_at: string
          id: string
          ip_asset_id: string
          notes: string | null
          requested_by: string
          status: string
          updated_at: string
          verification_date: string | null
          verified_by: string | null
        }
        Insert: {
          created_at?: string
          id?: string
          ip_asset_id: string
          notes?: string | null
          requested_by: string
          status?: string
          updated_at?: string
          verification_date?: string | null
          verified_by?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          ip_asset_id?: string
          notes?: string | null
          requested_by?: string
          status?: string
          updated_at?: string
          verification_date?: string | null
          verified_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ip_verifications_ip_asset_id_fkey"
            columns: ["ip_asset_id"]
            isOneToOne: false
            referencedRelation: "ip_assets"
            referencedColumns: ["id"]
          },
        ]
      }
      licensee_profiles: {
        Row: {
          address: string | null
          business_type: string | null
          city: string | null
          company_name: string
          company_website: string | null
          country: string | null
          created_at: string
          id: string
          industry: string | null
          tax_id: string | null
          updated_at: string
          user_id: string
          verified: boolean | null
        }
        Insert: {
          address?: string | null
          business_type?: string | null
          city?: string | null
          company_name: string
          company_website?: string | null
          country?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id: string
          verified?: boolean | null
        }
        Update: {
          address?: string | null
          business_type?: string | null
          city?: string | null
          company_name?: string
          company_website?: string | null
          country?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      licensor_profiles: {
        Row: {
          address: string | null
          city: string | null
          company_description: string | null
          company_name: string
          company_website: string | null
          country: string | null
          created_at: string
          id: string
          portfolio_description: string | null
          tax_id: string | null
          updated_at: string
          user_id: string
          verified: boolean | null
        }
        Insert: {
          address?: string | null
          city?: string | null
          company_description?: string | null
          company_name: string
          company_website?: string | null
          country?: string | null
          created_at?: string
          id?: string
          portfolio_description?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id: string
          verified?: boolean | null
        }
        Update: {
          address?: string | null
          city?: string | null
          company_description?: string | null
          company_name?: string
          company_website?: string | null
          country?: string | null
          created_at?: string
          id?: string
          portfolio_description?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      newsletter_subscribers: {
        Row: {
          email: string
          id: string
          is_active: boolean
          source: string | null
          subscribed_at: string
        }
        Insert: {
          email: string
          id?: string
          is_active?: boolean
          source?: string | null
          subscribed_at?: string
        }
        Update: {
          email?: string
          id?: string
          is_active?: boolean
          source?: string | null
          subscribed_at?: string
        }
        Relationships: []
      }
      notifications: {
        Row: {
          action_url: string | null
          created_at: string
          id: string
          message: string
          metadata: Json | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        Insert: {
          action_url?: string | null
          created_at?: string
          id?: string
          message: string
          metadata?: Json | null
          read?: boolean
          title: string
          type?: string
          user_id: string
        }
        Update: {
          action_url?: string | null
          created_at?: string
          id?: string
          message?: string
          metadata?: Json | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          email: string | null
          first_name: string | null
          id: string
          language: string | null
          last_name: string | null
          phone: string | null
          updated_at: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          id: string
          language?: string | null
          last_name?: string | null
          phone?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          id?: string
          language?: string | null
          last_name?: string | null
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      project_tasks: {
        Row: {
          assigned_to: string | null
          completed_at: string | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          priority: string | null
          project_id: string
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          project_id: string
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assigned_to?: string | null
          completed_at?: string | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          priority?: string | null
          project_id?: string
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_tasks_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          budget: number | null
          created_at: string
          description: string | null
          end_date: string | null
          id: string
          metadata: Json | null
          name: string
          priority: string | null
          start_date: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          budget?: number | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          metadata?: Json | null
          name: string
          priority?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          budget?: number | null
          created_at?: string
          description?: string | null
          end_date?: string | null
          id?: string
          metadata?: Json | null
          name?: string
          priority?: string | null
          start_date?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      royalty_payments: {
        Row: {
          agreement_id: string | null
          amount: number
          created_at: string
          currency: string | null
          due_date: string | null
          id: string
          notes: string | null
          paid_date: string | null
          payment_method: string | null
          reference_number: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          agreement_id?: string | null
          amount: number
          created_at?: string
          currency?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          paid_date?: string | null
          payment_method?: string | null
          reference_number?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          agreement_id?: string | null
          amount?: number
          created_at?: string
          currency?: string | null
          due_date?: string | null
          id?: string
          notes?: string | null
          paid_date?: string | null
          payment_method?: string | null
          reference_number?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "royalty_payments_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      service_provider_profiles: {
        Row: {
          address: string | null
          certifications: string[] | null
          city: string | null
          company_name: string
          company_website: string | null
          country: string | null
          created_at: string
          id: string
          services_offered: string[] | null
          specialization: string | null
          tax_id: string | null
          updated_at: string
          user_id: string
          verified: boolean | null
        }
        Insert: {
          address?: string | null
          certifications?: string[] | null
          city?: string | null
          company_name: string
          company_website?: string | null
          country?: string | null
          created_at?: string
          id?: string
          services_offered?: string[] | null
          specialization?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id: string
          verified?: boolean | null
        }
        Update: {
          address?: string | null
          certifications?: string[] | null
          city?: string | null
          company_name?: string
          company_website?: string | null
          country?: string | null
          created_at?: string
          id?: string
          services_offered?: string[] | null
          specialization?: string | null
          tax_id?: string | null
          updated_at?: string
          user_id?: string
          verified?: boolean | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      wallet_rate_limits: {
        Row: {
          created_at: string
          id: string
          operation_type: string
          request_count: number
          user_id: string
          window_start: string
        }
        Insert: {
          created_at?: string
          id?: string
          operation_type: string
          request_count?: number
          user_id: string
          window_start?: string
        }
        Update: {
          created_at?: string
          id?: string
          operation_type?: string
          request_count?: number
          user_id?: string
          window_start?: string
        }
        Relationships: []
      }
      wallet_transactions: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          id: string
          reference_id: string | null
          transaction_type: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          id?: string
          reference_id?: string | null
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      wallets: {
        Row: {
          balance: number
          created_at: string
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          balance?: number
          created_at?: string
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      credit_wallet: {
        Args: {
          p_amount: number
          p_description?: string
          p_reference_id?: string
          p_transaction_type: string
          p_user_id: string
        }
        Returns: Json
      }
      debit_wallet: {
        Args: {
          p_amount: number
          p_description?: string
          p_reference_id?: string
          p_transaction_type: string
          p_user_id: string
        }
        Returns: Json
      }
      get_wallet_balance: { Args: { p_user_id: string }; Returns: number }
      has_any_role: {
        Args: {
          _roles: Database["public"]["Enums"]["app_role"][]
          _user_id: string
        }
        Returns: boolean
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_article_view: {
        Args: { p_article_id: string }
        Returns: number
      }
      log_article_audit: {
        Args: {
          p_action: string
          p_article_id: string
          p_effective_published_at?: string
          p_metadata?: Json
          p_new_status?: string
          p_notes?: string
          p_previous_status?: string
          p_scheduled_at?: string
        }
        Returns: string
      }
      log_ip_audit: {
        Args: {
          p_action: string
          p_ip_asset_id: string
          p_metadata?: Json
          p_new_status?: string
          p_notes?: string
          p_previous_status?: string
        }
        Returns: string
      }
      publish_scheduled_articles: { Args: never; Returns: number }
    }
    Enums: {
      app_role:
        | "admin"
        | "licensor"
        | "licensee"
        | "service_provider"
        | "factory"
        | "consumer"
        | "professional"
      content_source_type: "rss" | "api" | "scraper" | "manual" | "ai_generated"
      content_status:
        | "draft"
        | "pending_review"
        | "published"
        | "archived"
        | "rejected"
        | "scheduled"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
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
      app_role: [
        "admin",
        "licensor",
        "licensee",
        "service_provider",
        "factory",
        "consumer",
        "professional",
      ],
      content_source_type: ["rss", "api", "scraper", "manual", "ai_generated"],
      content_status: [
        "draft",
        "pending_review",
        "published",
        "archived",
        "rejected",
        "scheduled",
      ],
    },
  },
} as const
