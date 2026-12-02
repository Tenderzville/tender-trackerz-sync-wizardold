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
    PostgrestVersion: "12.2.12"
  }
  public: {
    Tables: {
      ai_analyses: {
        Row: {
          analysis_data: Json | null
          confidence_score: number | null
          created_at: string | null
          estimated_value_max: number | null
          estimated_value_min: number | null
          id: number
          model_version: string | null
          recommendations: string[] | null
          tender_id: number
          updated_at: string | null
          win_probability: number | null
        }
        ComputedFields: never
        Insert: {
          analysis_data?: Json | null
          confidence_score?: number | null
          created_at?: string | null
          estimated_value_max?: number | null
          estimated_value_min?: number | null
          id?: number
          model_version?: string | null
          recommendations?: string[] | null
          tender_id: number
          updated_at?: string | null
          win_probability?: number | null
        }
        Update: {
          analysis_data?: Json | null
          confidence_score?: number | null
          created_at?: string | null
          estimated_value_max?: number | null
          estimated_value_min?: number | null
          id?: number
          model_version?: string | null
          recommendations?: string[] | null
          tender_id?: number
          updated_at?: string | null
          win_probability?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_analyses_tender_fk"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_analyses_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      automation_logs: {
        Row: {
          completed_at: string | null
          duration_ms: number | null
          error_message: string | null
          executed_at: string
          function_name: string
          id: number
          result_data: Json | null
          status: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          duration_ms?: number | null
          error_message?: string | null
          executed_at?: string
          function_name: string
          id?: number
          result_data?: Json | null
          status?: string
        }
        Update: {
          completed_at?: string | null
          duration_ms?: number | null
          error_message?: string | null
          executed_at?: string
          function_name?: string
          id?: number
          result_data?: Json | null
          status?: string
        }
        Relationships: []
      }
      backup_logs: {
        Row: {
          backup_location: string
          backup_status: string | null
          backup_type: string
          checksum: string | null
          completed_at: string | null
          created_at: string | null
          error_message: string | null
          file_size: number | null
          id: number
        }
        ComputedFields: never
        Insert: {
          backup_location: string
          backup_status?: string | null
          backup_type: string
          checksum?: string | null
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          file_size?: number | null
          id?: number
        }
        Update: {
          backup_location?: string
          backup_status?: string | null
          backup_type?: string
          checksum?: string | null
          completed_at?: string | null
          created_at?: string | null
          error_message?: string | null
          file_size?: number | null
          id?: number
        }
        Relationships: []
      }
      consortium_members: {
        Row: {
          certificate_expiry_dates: string[] | null
          certificate_names: string[] | null
          company_name: string | null
          consortium_id: number
          contribution: string | null
          contribution_details: string | null
          document_urls: string[] | null
          expertise: string | null
          id: number
          joined_at: string | null
          role: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_expiry_dates?: string[] | null
          certificate_names?: string[] | null
          company_name?: string | null
          consortium_id: number
          contribution?: string | null
          contribution_details?: string | null
          document_urls?: string[] | null
          expertise?: string | null
          id?: number
          joined_at?: string | null
          role?: string | null
          user_id: string
        }
        Update: {
          certificate_expiry_dates?: string[] | null
          certificate_names?: string[] | null
          company_name?: string | null
          consortium_id?: number
          contribution?: string | null
          contribution_details?: string | null
          document_urls?: string[] | null
          expertise?: string | null
          id?: number
          joined_at?: string | null
          role?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "consortium_members_consortium_id_fkey"
            columns: ["consortium_id"]
            isOneToOne: false
            referencedRelation: "consortiums"
            referencedColumns: ["id"]
          },
        ]
      }
      consortiums: {
        Row: {
          created_at: string | null
          created_by: string
          description: string | null
          id: number
          max_members: number | null
          name: string
          required_skills: string[] | null
          status: string | null
          tender_id: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          created_by: string
          description?: string | null
          id?: number
          max_members?: number | null
          name: string
          required_skills?: string[] | null
          status?: string | null
          tender_id?: number | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          created_by?: string
          description?: string | null
          id?: number
          max_members?: number | null
          name?: string
          required_skills?: string[] | null
          status?: string | null
          tender_id?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "consortiums_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      error_logs: {
        Row: {
          created_at: string
          error_message: string
          error_stack: string | null
          function_name: string
          id: number
          ip_address: string | null
          request_metadata: Json | null
          severity: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message: string
          error_stack?: string | null
          function_name: string
          id?: never
          ip_address?: string | null
          request_metadata?: Json | null
          severity?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          error_message?: string
          error_stack?: string | null
          function_name?: string
          id?: never
          ip_address?: string | null
          request_metadata?: Json | null
          severity?: string
          user_id?: string | null
        }
        Relationships: []
      }
      forum_posts: {
        Row: {
          body: string
          created_at: string
          id: number
          is_locked: boolean
          is_pinned: boolean
          parent_id: number | null
          tags: string[]
          title: string | null
          updated_at: string
          upvotes: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: number
          is_locked?: boolean
          is_pinned?: boolean
          parent_id?: number | null
          tags?: string[]
          title?: string | null
          updated_at?: string
          upvotes?: number
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: number
          is_locked?: boolean
          is_pinned?: boolean
          parent_id?: number | null
          tags?: string[]
          title?: string | null
          updated_at?: string
          upvotes?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_posts_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      forum_votes: {
        Row: {
          created_at: string
          id: number
          post_id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: number
          post_id: number
          user_id: string
        }
        Update: {
          created_at?: string
          id?: number
          post_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "forum_votes_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "forum_posts"
            referencedColumns: ["id"]
          },
        ]
      }
      historical_tender_awards: {
        Row: {
          award_date: string | null
          awarded_amount: number | null
          bid_count: number | null
          category: string
          competition_level: string | null
          created_at: string | null
          id: number
          location: string | null
          organization: string
          original_budget: number | null
          price_to_budget_ratio: number | null
          procurement_method: string | null
          scraped_from: string | null
          source_url: string | null
          tender_number: string | null
          tender_type: string | null
          title: string
          updated_at: string | null
          winner_name: string | null
          winner_type: string | null
        }
        ComputedFields: never
        Insert: {
          award_date?: string | null
          awarded_amount?: number | null
          bid_count?: number | null
          category: string
          competition_level?: string | null
          created_at?: string | null
          id?: number
          location?: string | null
          organization: string
          original_budget?: number | null
          price_to_budget_ratio?: number | null
          procurement_method?: string | null
          scraped_from?: string | null
          source_url?: string | null
          tender_number?: string | null
          tender_type?: string | null
          title: string
          updated_at?: string | null
          winner_name?: string | null
          winner_type?: string | null
        }
        Update: {
          award_date?: string | null
          awarded_amount?: number | null
          bid_count?: number | null
          category?: string
          competition_level?: string | null
          created_at?: string | null
          id?: number
          location?: string | null
          organization?: string
          original_budget?: number | null
          price_to_budget_ratio?: number | null
          procurement_method?: string | null
          scraped_from?: string | null
          source_url?: string | null
          tender_number?: string | null
          tender_type?: string | null
          title?: string
          updated_at?: string | null
          winner_name?: string | null
          winner_type?: string | null
        }
        Relationships: []
      }
      learning_courses: {
        Row: {
          amount: number
          course_url: string | null
          created_at: string | null
          currency: string
          description: string | null
          description_sw: string | null
          duration: string | null
          duration_sw: string | null
          enrollment_count: number | null
          id: number
          is_approved: boolean
          is_published: boolean
          level: string
          modules: number
          payment_reference: string | null
          payment_status: string
          title: string
          title_sw: string | null
          topics: string[] | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          course_url?: string | null
          created_at?: string | null
          currency?: string
          description?: string | null
          description_sw?: string | null
          duration?: string | null
          duration_sw?: string | null
          enrollment_count?: number | null
          id?: number
          is_approved?: boolean
          is_published?: boolean
          level?: string
          modules?: number
          payment_reference?: string | null
          payment_status?: string
          title: string
          title_sw?: string | null
          topics?: string[] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          course_url?: string | null
          created_at?: string | null
          currency?: string
          description?: string | null
          description_sw?: string | null
          duration?: string | null
          duration_sw?: string | null
          enrollment_count?: number | null
          id?: number
          is_approved?: boolean
          is_published?: boolean
          level?: string
          modules?: number
          payment_reference?: string | null
          payment_status?: string
          title?: string
          title_sw?: string | null
          topics?: string[] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      learning_guides: {
        Row: {
          amount: number
          category: string
          content: string
          content_sw: string | null
          created_at: string | null
          currency: string
          description: string
          description_sw: string | null
          id: number
          is_approved: boolean
          is_published: boolean
          payment_reference: string | null
          payment_status: string
          read_time: string | null
          title: string
          title_sw: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          content: string
          content_sw?: string | null
          created_at?: string | null
          currency?: string
          description: string
          description_sw?: string | null
          id?: number
          is_approved?: boolean
          is_published?: boolean
          payment_reference?: string | null
          payment_status?: string
          read_time?: string | null
          title: string
          title_sw?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          content?: string
          content_sw?: string | null
          created_at?: string | null
          currency?: string
          description?: string
          description_sw?: string | null
          id?: number
          is_approved?: boolean
          is_published?: boolean
          payment_reference?: string | null
          payment_status?: string
          read_time?: string | null
          title?: string
          title_sw?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      learning_templates: {
        Row: {
          amount: number
          category: string
          created_at: string | null
          currency: string
          description: string | null
          description_sw: string | null
          download_count: number | null
          file_url: string
          format: string
          id: number
          is_approved: boolean
          is_published: boolean
          payment_reference: string | null
          payment_status: string
          title: string
          title_sw: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          category?: string
          created_at?: string | null
          currency?: string
          description?: string | null
          description_sw?: string | null
          download_count?: number | null
          file_url: string
          format?: string
          id?: number
          is_approved?: boolean
          is_published?: boolean
          payment_reference?: string | null
          payment_status?: string
          title: string
          title_sw?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          amount?: number
          category?: string
          created_at?: string | null
          currency?: string
          description?: string | null
          description_sw?: string | null
          download_count?: number | null
          file_url?: string
          format?: string
          id?: number
          is_approved?: boolean
          is_published?: boolean
          payment_reference?: string | null
          payment_status?: string
          title?: string
          title_sw?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      outbound_link_clicks: {
        Row: {
          campaign: string | null
          created_at: string
          destination: string
          id: string
          ip_address: unknown
          referrer: string | null
          source: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          campaign?: string | null
          created_at?: string
          destination: string
          id?: string
          ip_address?: unknown
          referrer?: string | null
          source?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          campaign?: string | null
          created_at?: string
          destination?: string
          id?: string
          ip_address?: unknown
          referrer?: string | null
          source?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      outbound_webhooks: {
        Row: {
          created_at: string
          event_types: string[]
          id: string
          is_active: boolean
          last_triggered_at: string | null
          name: string
          total_sent: number
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          event_types?: string[]
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          name: string
          total_sent?: number
          url: string
        }
        Update: {
          created_at?: string
          event_types?: string[]
          id?: string
          is_active?: boolean
          last_triggered_at?: string | null
          name?: string
          total_sent?: number
          url?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          business_type: string | null
          company: string | null
          company_verified: boolean | null
          created_at: string | null
          email: string | null
          first_name: string | null
          founding_member_expires_at: string | null
          founding_member_granted_at: string | null
          id: string
          is_early_user: boolean | null
          is_founding_member: boolean | null
          last_name: string | null
          linkedin_profile_url: string | null
          linkedin_tag_opt_in: boolean
          linkedin_tagged_at: string | null
          location: string | null
          lock_reason: string | null
          loyalty_points: number | null
          paypal_subscription_id: string | null
          paystack_customer_code: string | null
          paystack_subscription_code: string | null
          phone_number: string | null
          profile_image_url: string | null
          referral_code: string | null
          referred_by: string | null
          subscription_end_date: string | null
          subscription_locked: boolean | null
          subscription_start_date: string | null
          subscription_status: string | null
          subscription_type: string | null
          total_referrals: number | null
          twitter_followed: boolean | null
          updated_at: string | null
          verified_at: string | null
        }
        ComputedFields: never
        Insert: {
          business_type?: string | null
          company?: string | null
          company_verified?: boolean | null
          created_at?: string | null
          email?: string | null
          first_name?: string | null
          founding_member_expires_at?: string | null
          founding_member_granted_at?: string | null
          id: string
          is_early_user?: boolean | null
          is_founding_member?: boolean | null
          last_name?: string | null
          linkedin_profile_url?: string | null
          linkedin_tag_opt_in?: boolean
          linkedin_tagged_at?: string | null
          location?: string | null
          lock_reason?: string | null
          loyalty_points?: number | null
          paypal_subscription_id?: string | null
          paystack_customer_code?: string | null
          paystack_subscription_code?: string | null
          phone_number?: string | null
          profile_image_url?: string | null
          referral_code?: string | null
          referred_by?: string | null
          subscription_end_date?: string | null
          subscription_locked?: boolean | null
          subscription_start_date?: string | null
          subscription_status?: string | null
          subscription_type?: string | null
          total_referrals?: number | null
          twitter_followed?: boolean | null
          updated_at?: string | null
          verified_at?: string | null
        }
        Update: {
          business_type?: string | null
          company?: string | null
          company_verified?: boolean | null
          created_at?: string | null
          email?: string | null
          first_name?: string | null
          founding_member_expires_at?: string | null
          founding_member_granted_at?: string | null
          id?: string
          is_early_user?: boolean | null
          is_founding_member?: boolean | null
          last_name?: string | null
          linkedin_profile_url?: string | null
          linkedin_tag_opt_in?: boolean
          linkedin_tagged_at?: string | null
          location?: string | null
          lock_reason?: string | null
          loyalty_points?: number | null
          paypal_subscription_id?: string | null
          paystack_customer_code?: string | null
          paystack_subscription_code?: string | null
          phone_number?: string | null
          profile_image_url?: string | null
          referral_code?: string | null
          referred_by?: string | null
          subscription_end_date?: string | null
          subscription_locked?: boolean | null
          subscription_start_date?: string | null
          subscription_status?: string | null
          subscription_type?: string | null
          total_referrals?: number | null
          twitter_followed?: boolean | null
          updated_at?: string | null
          verified_at?: string | null
        }
        Relationships: []
      }
      push_subscriptions: {
        Row: {
          auth: string
          created_at: string
          endpoint: string
          id: string
          last_used_at: string | null
          p256dh: string
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          auth: string
          created_at?: string
          endpoint: string
          id?: string
          last_used_at?: string | null
          p256dh: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          auth?: string
          created_at?: string
          endpoint?: string
          id?: string
          last_used_at?: string | null
          p256dh?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: []
      }
      rate_limit_entries: {
        Row: {
          created_at: string
          endpoint: string
          id: number
          identifier: string
          request_count: number
          window_start: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint: string
          id?: never
          identifier: string
          request_count?: number
          window_start?: string
        }
        Update: {
          created_at?: string
          endpoint?: string
          id?: never
          identifier?: string
          request_count?: number
          window_start?: string
        }
        Relationships: []
      }
      rfq_quotes: {
        Row: {
          attachments: string[] | null
          delivery_timeline: string | null
          financier_contact: string | null
          financier_details: string | null
          financier_name: string | null
          id: number
          proposal_text: string | null
          quoted_amount: number
          rfq_id: number
          show_interest_publicly: boolean | null
          status: string | null
          sub_contractors: Json | null
          submitted_at: string | null
          supplier_id: string
          terms_and_conditions: string | null
          updated_at: string | null
          validity_period: number | null
        }
        ComputedFields: never
        Insert: {
          attachments?: string[] | null
          delivery_timeline?: string | null
          financier_contact?: string | null
          financier_details?: string | null
          financier_name?: string | null
          id?: number
          proposal_text?: string | null
          quoted_amount: number
          rfq_id: number
          show_interest_publicly?: boolean | null
          status?: string | null
          sub_contractors?: Json | null
          submitted_at?: string | null
          supplier_id: string
          terms_and_conditions?: string | null
          updated_at?: string | null
          validity_period?: number | null
        }
        Update: {
          attachments?: string[] | null
          delivery_timeline?: string | null
          financier_contact?: string | null
          financier_details?: string | null
          financier_name?: string | null
          id?: number
          proposal_text?: string | null
          quoted_amount?: number
          rfq_id?: number
          show_interest_publicly?: boolean | null
          status?: string | null
          sub_contractors?: Json | null
          submitted_at?: string | null
          supplier_id?: string
          terms_and_conditions?: string | null
          updated_at?: string | null
          validity_period?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "rfq_quotes_rfq_fk"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_quotes_rfq_id_fkey"
            columns: ["rfq_id"]
            isOneToOne: false
            referencedRelation: "rfqs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rfq_quotes_supplier_fk"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      rfqs: {
        Row: {
          allow_interest_visibility: boolean | null
          budget_range_max: number | null
          budget_range_min: number | null
          category: string
          created_at: string | null
          deadline: string
          description: string
          document_links: string[] | null
          documents: string[] | null
          financier_contact: string | null
          financier_details: string | null
          financier_name: string | null
          id: number
          location: string
          preferred_suppliers: string[] | null
          requirements: string[] | null
          status: string | null
          sub_contractors: Json | null
          tags: string[] | null
          title: string
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          allow_interest_visibility?: boolean | null
          budget_range_max?: number | null
          budget_range_min?: number | null
          category: string
          created_at?: string | null
          deadline: string
          description: string
          document_links?: string[] | null
          documents?: string[] | null
          financier_contact?: string | null
          financier_details?: string | null
          financier_name?: string | null
          id?: number
          location: string
          preferred_suppliers?: string[] | null
          requirements?: string[] | null
          status?: string | null
          sub_contractors?: Json | null
          tags?: string[] | null
          title: string
          updated_at?: string | null
          user_id: string
        }
        Update: {
          allow_interest_visibility?: boolean | null
          budget_range_max?: number | null
          budget_range_min?: number | null
          category?: string
          created_at?: string | null
          deadline?: string
          description?: string
          document_links?: string[] | null
          documents?: string[] | null
          financier_contact?: string | null
          financier_details?: string | null
          financier_name?: string | null
          id?: number
          location?: string
          preferred_suppliers?: string[] | null
          requirements?: string[] | null
          status?: string | null
          sub_contractors?: Json | null
          tags?: string[] | null
          title?: string
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "rfqs_user_fk"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_tenders: {
        Row: {
          created_at: string | null
          id: number
          tender_id: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: number
          tender_id: number
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: number
          tender_id?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_tenders_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      security_audit_log: {
        Row: {
          action_type: string
          created_at: string | null
          id: string
          ip_address: unknown
          record_id: string | null
          table_name: string
          user_agent: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action_type: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          record_id?: string | null
          table_name: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action_type?: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          record_id?: string | null
          table_name?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      service_provider_ads: {
        Row: {
          ad_type: string
          amount: number
          created_at: string
          currency: string
          description: string | null
          expires_at: string | null
          id: number
          is_active: boolean
          payment_reference: string | null
          payment_status: string
          provider_id: number
          starts_at: string | null
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          ad_type?: string
          amount?: number
          created_at?: string
          currency?: string
          description?: string | null
          expires_at?: string | null
          id?: number
          is_active?: boolean
          payment_reference?: string | null
          payment_status?: string
          provider_id: number
          starts_at?: string | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ad_type?: string
          amount?: number
          created_at?: string
          currency?: string
          description?: string | null
          expires_at?: string | null
          id?: number
          is_active?: boolean
          payment_reference?: string | null
          payment_status?: string
          provider_id?: number
          starts_at?: string | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_provider_ads_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "service_providers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_provider_ads_provider_id_fkey"
            columns: ["provider_id"]
            isOneToOne: false
            referencedRelation: "service_providers_public"
            referencedColumns: ["id"]
          },
        ]
      }
      service_providers: {
        Row: {
          availability: string | null
          certifications: string[] | null
          created_at: string | null
          description: string | null
          email: string
          experience: number | null
          hourly_rate: number | null
          id: number
          linkedin: string | null
          name: string
          phone: string | null
          portfolio: string[] | null
          profile_image: string | null
          rating: number | null
          review_count: number | null
          specialization: string
          updated_at: string | null
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          certifications?: string[] | null
          created_at?: string | null
          description?: string | null
          email: string
          experience?: number | null
          hourly_rate?: number | null
          id?: number
          linkedin?: string | null
          name: string
          phone?: string | null
          portfolio?: string[] | null
          profile_image?: string | null
          rating?: number | null
          review_count?: number | null
          specialization: string
          updated_at?: string | null
          user_id: string
          website?: string | null
        }
        Update: {
          availability?: string | null
          certifications?: string[] | null
          created_at?: string | null
          description?: string | null
          email?: string
          experience?: number | null
          hourly_rate?: number | null
          id?: number
          linkedin?: string | null
          name?: string
          phone?: string | null
          portfolio?: string[] | null
          profile_image?: string | null
          rating?: number | null
          review_count?: number | null
          specialization?: string
          updated_at?: string | null
          user_id?: string
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_providers_user_fk"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      site_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: NonNullable<Json>
        }
        Relationships: []
      }
      subscription_history: {
        Row: {
          action: string
          amount: number | null
          created_at: string | null
          currency: string | null
          from_plan: string | null
          id: number
          metadata: Json | null
          payment_reference: string | null
          to_plan: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          amount?: number | null
          created_at?: string | null
          currency?: string | null
          from_plan?: string | null
          id?: number
          metadata?: Json | null
          payment_reference?: string | null
          to_plan?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          amount?: number | null
          created_at?: string | null
          currency?: string | null
          from_plan?: string | null
          id?: number
          metadata?: Json | null
          payment_reference?: string | null
          to_plan?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      tender_analytics: {
        Row: {
          applications_count: number | null
          created_at: string | null
          id: number
          last_viewed: string | null
          saves_count: number | null
          tender_id: number
          updated_at: string | null
          views_count: number | null
        }
        ComputedFields: never
        Insert: {
          applications_count?: number | null
          created_at?: string | null
          id?: number
          last_viewed?: string | null
          saves_count?: number | null
          tender_id: number
          updated_at?: string | null
          views_count?: number | null
        }
        Update: {
          applications_count?: number | null
          created_at?: string | null
          id?: number
          last_viewed?: string | null
          saves_count?: number | null
          tender_id?: number
          updated_at?: string | null
          views_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "tender_analytics_tender_fk"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tender_analytics_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      tender_categories: {
        Row: {
          created_at: string | null
          description: string | null
          id: number
          name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          description?: string | null
          id?: number
          name: string
        }
        Update: {
          created_at?: string | null
          description?: string | null
          id?: number
          name?: string
        }
        Relationships: []
      }
      tender_posters: {
        Row: {
          county: string | null
          created_at: string
          created_by: string
          description: string | null
          ends_at: string | null
          id: number
          image_path: string
          is_active: boolean
          link_url: string | null
          starts_at: string
          tender_id: number | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          county?: string | null
          created_at?: string
          created_by: string
          description?: string | null
          ends_at?: string | null
          id?: never
          image_path: string
          is_active?: boolean
          link_url?: string | null
          starts_at?: string
          tender_id?: number | null
          title: string
          updated_at?: string
        }
        Update: {
          county?: string | null
          created_at?: string
          created_by?: string
          description?: string | null
          ends_at?: string | null
          id?: never
          image_path?: string
          is_active?: boolean
          link_url?: string | null
          starts_at?: string
          tender_id?: number | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tender_posters_tender_id_fkey"
            columns: ["tender_id"]
            isOneToOne: false
            referencedRelation: "tenders"
            referencedColumns: ["id"]
          },
        ]
      }
      tenders: {
        Row: {
          budget_estimate: number | null
          category: string
          contact_email: string | null
          contact_phone: string | null
          created_at: string | null
          deadline: string
          description: string
          documents: string[] | null
          id: number
          linkedin_posted_at: string | null
          location: string
          organization: string
          publish_date: string | null
          requirements: string[] | null
          scraped_from: string | null
          source_status: string
          source_url: string | null
          source_verified_at: string | null
          status: string | null
          telegram_notified_at: string | null
          tender_number: string | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          budget_estimate?: number | null
          category: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          deadline: string
          description: string
          documents?: string[] | null
          id?: number
          linkedin_posted_at?: string | null
          location: string
          organization: string
          publish_date?: string | null
          requirements?: string[] | null
          scraped_from?: string | null
          source_status?: string
          source_url?: string | null
          source_verified_at?: string | null
          status?: string | null
          telegram_notified_at?: string | null
          tender_number?: string | null
          title: string
          updated_at?: string | null
        }
        Update: {
          budget_estimate?: number | null
          category?: string
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string | null
          deadline?: string
          description?: string
          documents?: string[] | null
          id?: number
          linkedin_posted_at?: string | null
          location?: string
          organization?: string
          publish_date?: string | null
          requirements?: string[] | null
          scraped_from?: string | null
          source_status?: string
          source_url?: string | null
          source_verified_at?: string | null
          status?: string | null
          telegram_notified_at?: string | null
          tender_number?: string | null
          title?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      tutorials: {
        Row: {
          audience: string
          created_at: string
          description: string | null
          duration: string | null
          id: string
          is_published: boolean
          slug: string
          sort_order: number
          title: string
          updated_at: string
          youtube_url: string | null
        }
        ComputedFields: never
        Insert: {
          audience?: string
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          is_published?: boolean
          slug: string
          sort_order?: number
          title: string
          updated_at?: string
          youtube_url?: string | null
        }
        Update: {
          audience?: string
          created_at?: string
          description?: string | null
          duration?: string | null
          id?: string
          is_published?: boolean
          slug?: string
          sort_order?: number
          title?: string
          updated_at?: string
          youtube_url?: string | null
        }
        Relationships: []
      }
      user_alerts: {
        Row: {
          created_at: string | null
          data: Json | null
          id: number
          is_read: boolean | null
          message: string
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          data?: Json | null
          id?: number
          is_read?: boolean | null
          message: string
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          data?: Json | null
          id?: number
          is_read?: boolean | null
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: []
      }
      user_integrations: {
        Row: {
          api_key: string | null
          created_at: string
          delivery_count: number
          events: string[]
          failure_count: number
          filters: NonNullable<Json>
          id: string
          is_active: boolean
          last_error: string | null
          last_status: string | null
          last_triggered_at: string | null
          name: string
          provider: string
          updated_at: string
          user_id: string
          webhook_url: string
        }
        ComputedFields: never
        Insert: {
          api_key?: string | null
          created_at?: string
          delivery_count?: number
          events?: string[]
          failure_count?: number
          filters?: NonNullable<Json>
          id?: string
          is_active?: boolean
          last_error?: string | null
          last_status?: string | null
          last_triggered_at?: string | null
          name: string
          provider?: string
          updated_at?: string
          user_id: string
          webhook_url: string
        }
        Update: {
          api_key?: string | null
          created_at?: string
          delivery_count?: number
          events?: string[]
          failure_count?: number
          filters?: NonNullable<Json>
          id?: string
          is_active?: boolean
          last_error?: string | null
          last_status?: string | null
          last_triggered_at?: string | null
          name?: string
          provider?: string
          updated_at?: string
          user_id?: string
          webhook_url?: string
        }
        Relationships: []
      }
      user_preferences: {
        Row: {
          budget_max: number | null
          budget_min: number | null
          counties: string[] | null
          created_at: string | null
          eligibility_types: string[] | null
          id: string
          keywords: string[] | null
          notification_email: boolean | null
          notification_push: boolean | null
          notification_sms: boolean | null
          sectors: string[] | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          budget_max?: number | null
          budget_min?: number | null
          counties?: string[] | null
          created_at?: string | null
          eligibility_types?: string[] | null
          id?: string
          keywords?: string[] | null
          notification_email?: boolean | null
          notification_push?: boolean | null
          notification_sms?: boolean | null
          sectors?: string[] | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          budget_max?: number | null
          budget_min?: number | null
          counties?: string[] | null
          created_at?: string | null
          eligibility_types?: string[] | null
          id?: string
          keywords?: string[] | null
          notification_email?: boolean | null
          notification_push?: boolean | null
          notification_sms?: boolean | null
          sectors?: string[] | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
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
      verification_requests: {
        Row: {
          company_name: string
          created_at: string
          document_type: string
          document_url: string
          id: string
          registration_number: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_at: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          company_name: string
          created_at?: string
          document_type?: string
          document_url: string
          id?: string
          registration_number?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          company_name?: string
          created_at?: string
          document_type?: string
          document_url?: string
          id?: string
          registration_number?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      version_tracking: {
        Row: {
          change_type: string | null
          changed_by: string | null
          changed_fields: Json | null
          changes_summary: string | null
          created_at: string | null
          entity_id: number
          entity_type: string
          id: number
          version_number: number
        }
        ComputedFields: never
        Insert: {
          change_type?: string | null
          changed_by?: string | null
          changed_fields?: Json | null
          changes_summary?: string | null
          created_at?: string | null
          entity_id: number
          entity_type: string
          id?: number
          version_number?: number
        }
        Update: {
          change_type?: string | null
          changed_by?: string | null
          changed_fields?: Json | null
          changes_summary?: string | null
          created_at?: string | null
          entity_id?: number
          entity_type?: string
          id?: number
          version_number?: number
        }
        Relationships: []
      }
      webhook_endpoints: {
        Row: {
          created_at: string
          id: string
          is_active: boolean
          last_received_at: string | null
          name: string
          secret: string
          secret_hash: string | null
          source: string
          total_received: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_received_at?: string | null
          name: string
          secret: string
          secret_hash?: string | null
          source: string
          total_received?: number
        }
        Update: {
          created_at?: string
          id?: string
          is_active?: boolean
          last_received_at?: string | null
          name?: string
          secret?: string
          secret_hash?: string | null
          source?: string
          total_received?: number
        }
        Relationships: []
      }
      webhook_ingestion_log: {
        Row: {
          created_at: string
          endpoint_id: string | null
          error_message: string | null
          id: number
          ip_address: string | null
          items_processed: number | null
          items_saved: number | null
          payload: Json | null
          source: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          endpoint_id?: string | null
          error_message?: string | null
          id?: number
          ip_address?: string | null
          items_processed?: number | null
          items_saved?: number | null
          payload?: Json | null
          source: string
          status?: string
        }
        Update: {
          created_at?: string
          endpoint_id?: string | null
          error_message?: string | null
          id?: number
          ip_address?: string | null
          items_processed?: number | null
          items_saved?: number | null
          payload?: Json | null
          source?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "webhook_ingestion_log_endpoint_id_fkey"
            columns: ["endpoint_id"]
            isOneToOne: false
            referencedRelation: "webhook_endpoints"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      service_providers_public: {
        Row: {
          availability: string | null
          certifications: string[] | null
          created_at: string | null
          description: string | null
          experience: number | null
          hourly_rate: number | null
          id: number | null
          linkedin: string | null
          name: string | null
          portfolio: string[] | null
          profile_image: string | null
          rating: number | null
          review_count: number | null
          specialization: string | null
          updated_at: string | null
          user_id: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          availability?: string | null
          certifications?: string[] | null
          created_at?: string | null
          description?: string | null
          experience?: number | null
          hourly_rate?: number | null
          id?: number | null
          linkedin?: string | null
          name?: string | null
          portfolio?: string[] | null
          profile_image?: string | null
          rating?: number | null
          review_count?: number | null
          specialization?: string | null
          updated_at?: string | null
          user_id?: string | null
          website?: string | null
        }
        Update: {
          availability?: string | null
          certifications?: string[] | null
          created_at?: string | null
          description?: string | null
          experience?: number | null
          hourly_rate?: number | null
          id?: number | null
          linkedin?: string | null
          name?: string | null
          portfolio?: string[] | null
          profile_image?: string | null
          rating?: number | null
          review_count?: number | null
          specialization?: string | null
          updated_at?: string | null
          user_id?: string | null
          website?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "service_providers_user_fk"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Functions: {
      cleanup_rate_limit_entries: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_founding_members_count: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      get_quote_financier: {
        Args: { _quote_id: number }
        Returns: {
          financier_contact: string
          financier_details: string
          financier_name: string
        }[]
      }
      get_rfq_financier: {
        Args: { _rfq_id: number }
        Returns: {
          financier_contact: string
          financier_details: string
          financier_name: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      reconcile_duplicate_tenders: {
        Args: Record<PropertyKey, never>
        Returns: number
      }
      tender_dedup_key: { Args: { _source_url: string }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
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
      app_role: ["admin", "moderator", "user"],
    },
  },
} as const
