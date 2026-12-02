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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      tb_admin_account: {
        Row: {
          admin_account_id: string
          created_at: string
          email: string
          full_name: string | null
          is_active: boolean
          role: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          admin_account_id: string
          created_at?: string
          email: string
          full_name?: string | null
          is_active?: boolean
          role?: string
          updated_at?: string
        }
        Update: {
          admin_account_id?: string
          created_at?: string
          email?: string
          full_name?: string | null
          is_active?: boolean
          role?: string
          updated_at?: string
        }
        Relationships: []
      }
      tb_blog_post: {
        Row: {
          author_name: string
          blog_post_id: number
          category: string
          content: string
          cover_image: string | null
          date_created: string
          date_updated: string
          excerpt: string
          published_at: string | null
          slug: string
          status: string
          title: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string
          blog_post_id?: never
          category?: string
          content: string
          cover_image?: string | null
          date_created?: string
          date_updated?: string
          excerpt: string
          published_at?: string | null
          slug: string
          status?: string
          title: string
        }
        Update: {
          author_name?: string
          blog_post_id?: never
          category?: string
          content?: string
          cover_image?: string | null
          date_created?: string
          date_updated?: string
          excerpt?: string
          published_at?: string | null
          slug?: string
          status?: string
          title?: string
        }
        Relationships: []
      }
      tb_category: {
        Row: {
          category_id: number
          created_at: string
          is_active: boolean
          name: string
          parent_category_id: number | null
          slug: string
        }
        ComputedFields: never
        Insert: {
          category_id?: never
          created_at?: string
          is_active?: boolean
          name: string
          parent_category_id?: number | null
          slug: string
        }
        Update: {
          category_id?: never
          created_at?: string
          is_active?: boolean
          name?: string
          parent_category_id?: number | null
          slug?: string
        }
        Relationships: [
          {
            foreignKeyName: "tb_category_parent_category_id_fkey"
            columns: ["parent_category_id"]
            isOneToOne: false
            referencedRelation: "tb_category"
            referencedColumns: ["category_id"]
          },
        ]
      }
      tb_contact_message: {
        Row: {
          contact_message_id: number
          date_created: string
          email: string
          full_name: string
          message: string
          phone: string | null
          subject: string
        }
        ComputedFields: never
        Insert: {
          contact_message_id?: never
          date_created?: string
          email: string
          full_name: string
          message: string
          phone?: string | null
          subject: string
        }
        Update: {
          contact_message_id?: never
          date_created?: string
          email?: string
          full_name?: string
          message?: string
          phone?: string | null
          subject?: string
        }
        Relationships: []
      }
      tb_enquiry: {
        Row: {
          channel: string
          chatwoot_conversation_id: number | null
          created_at: string
          customer_cell: string
          customer_email: string
          customer_name: string
          enquiry_id: number
          image_path: string | null
          message: string
          qualified_at: string | null
          rejection_note: string | null
          rejection_reason: string | null
          reviewed_at: string | null
          reviewed_by: string | null
          reviewed_by_email: string | null
          status: string
          subject: string | null
          supplier_account_id: string
        }
        ComputedFields: never
        Insert: {
          channel: string
          chatwoot_conversation_id?: number | null
          created_at?: string
          customer_cell: string
          customer_email: string
          customer_name: string
          enquiry_id?: never
          image_path?: string | null
          message: string
          qualified_at?: string | null
          rejection_note?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_by_email?: string | null
          status?: string
          subject?: string | null
          supplier_account_id: string
        }
        Update: {
          channel?: string
          chatwoot_conversation_id?: number | null
          created_at?: string
          customer_cell?: string
          customer_email?: string
          customer_name?: string
          enquiry_id?: never
          image_path?: string | null
          message?: string
          qualified_at?: string | null
          rejection_note?: string | null
          rejection_reason?: string | null
          reviewed_at?: string | null
          reviewed_by?: string | null
          reviewed_by_email?: string | null
          status?: string
          subject?: string | null
          supplier_account_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tb_enquiry_supplier_account_id_fkey"
            columns: ["supplier_account_id"]
            isOneToOne: false
            referencedRelation: "tb_supplier_account"
            referencedColumns: ["supplier_account_id"]
          },
        ]
      }
      tb_enquiry_audit: {
        Row: {
          action: string
          admin_account_id: string | null
          admin_email: string | null
          created_at: string
          details: Json | null
          enquiry_audit_id: number
          enquiry_id: number
          new_status: string | null
          original_status: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          admin_account_id?: string | null
          admin_email?: string | null
          created_at?: string
          details?: Json | null
          enquiry_audit_id?: never
          enquiry_id: number
          new_status?: string | null
          original_status?: string | null
        }
        Update: {
          action?: string
          admin_account_id?: string | null
          admin_email?: string | null
          created_at?: string
          details?: Json | null
          enquiry_audit_id?: never
          enquiry_id?: number
          new_status?: string | null
          original_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tb_enquiry_audit_enquiry_id_fkey"
            columns: ["enquiry_id"]
            isOneToOne: false
            referencedRelation: "tb_enquiry"
            referencedColumns: ["enquiry_id"]
          },
        ]
      }
      tb_package: {
        Row: {
          benefits: NonNullable<Json>
          created_by: string | null
          date_created: string
          date_updated: string
          description: string
          duration_months: number
          is_active: boolean
          is_recommended: boolean
          name: string
          package_id: number
          price: number
          sort_order: number
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          benefits?: NonNullable<Json>
          created_by?: string | null
          date_created?: string
          date_updated?: string
          description?: string
          duration_months?: number
          is_active?: boolean
          is_recommended?: boolean
          name: string
          package_id?: never
          price: number
          sort_order?: number
          updated_by?: string | null
        }
        Update: {
          benefits?: NonNullable<Json>
          created_by?: string | null
          date_created?: string
          date_updated?: string
          description?: string
          duration_months?: number
          is_active?: boolean
          is_recommended?: boolean
          name?: string
          package_id?: never
          price?: number
          sort_order?: number
          updated_by?: string | null
        }
        Relationships: []
      }
      tb_profile_view: {
        Row: {
          profile_view_id: number
          supplier_account_id: string
          viewed_at: string
          viewer_account_id: string | null
          visitor_hash: string
        }
        ComputedFields: never
        Insert: {
          profile_view_id?: never
          supplier_account_id: string
          viewed_at?: string
          viewer_account_id?: string | null
          visitor_hash: string
        }
        Update: {
          profile_view_id?: never
          supplier_account_id?: string
          viewed_at?: string
          viewer_account_id?: string | null
          visitor_hash?: string
        }
        Relationships: [
          {
            foreignKeyName: "tb_profile_view_supplier_account_id_fkey"
            columns: ["supplier_account_id"]
            isOneToOne: false
            referencedRelation: "tb_supplier_account"
            referencedColumns: ["supplier_account_id"]
          },
        ]
      }
      tb_subscription: {
        Row: {
          amount: number
          created_at: string
          expires_at: string | null
          failure_reason: string | null
          gateway: string
          gateway_reference: string | null
          is_test: boolean
          package_id: number | null
          paid_at: string | null
          payment_reference: string | null
          starts_at: string | null
          subscription_id: number
          subscription_status: string
          supplier_account_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string
          expires_at?: string | null
          failure_reason?: string | null
          gateway?: string
          gateway_reference?: string | null
          is_test?: boolean
          package_id?: number | null
          paid_at?: string | null
          payment_reference?: string | null
          starts_at?: string | null
          subscription_id?: never
          subscription_status?: string
          supplier_account_id: string
          updated_at?: string
        }
        Update: {
          amount?: number
          created_at?: string
          expires_at?: string | null
          failure_reason?: string | null
          gateway?: string
          gateway_reference?: string | null
          is_test?: boolean
          package_id?: number | null
          paid_at?: string | null
          payment_reference?: string | null
          starts_at?: string | null
          subscription_id?: never
          subscription_status?: string
          supplier_account_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "tb_subscription_package_id_fkey"
            columns: ["package_id"]
            isOneToOne: false
            referencedRelation: "tb_package"
            referencedColumns: ["package_id"]
          },
          {
            foreignKeyName: "tb_subscription_supplier_account_id_fkey"
            columns: ["supplier_account_id"]
            isOneToOne: false
            referencedRelation: "tb_supplier_account"
            referencedColumns: ["supplier_account_id"]
          },
        ]
      }
      tb_supplier_account: {
        Row: {
          created_at: string
          email: string
          policies_accepted_at: string | null
          privacy_accepted: boolean
          privacy_version: string | null
          status: string
          supplier_account_id: string
          terms_accepted: boolean
          terms_version: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          policies_accepted_at?: string | null
          privacy_accepted?: boolean
          privacy_version?: string | null
          status?: string
          supplier_account_id: string
          terms_accepted?: boolean
          terms_version?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string
          policies_accepted_at?: string | null
          privacy_accepted?: boolean
          privacy_version?: string | null
          status?: string
          supplier_account_id?: string
          terms_accepted?: boolean
          terms_version?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      tb_supplier_profile: {
        Row: {
          address: string | null
          business_description: string | null
          business_logo: string | null
          business_name: string
          category_id: number | null
          category_review_required: boolean
          cell_no: string | null
          city: string | null
          closing_time: string
          cover_image: string | null
          date_created: string
          date_updated: string
          faq: NonNullable<Json>
          is_product_seller: boolean
          is_service_provider: boolean
          notes: string | null
          opening_time: string
          other_service: string | null
          postal_code: string | null
          product_images: NonNullable<Json>
          products_offered: string[]
          province: string | null
          rejection_reason: string | null
          service_categories: string[]
          social_media_links: NonNullable<Json>
          status: string
          street_address: string | null
          suburb: string | null
          supplier_account_id: string
          supplier_profile_id: number
          updated_by: string | null
          website_url: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          business_description?: string | null
          business_logo?: string | null
          business_name?: string
          category_id?: number | null
          category_review_required?: boolean
          cell_no?: string | null
          city?: string | null
          closing_time?: string
          cover_image?: string | null
          date_created?: string
          date_updated?: string
          faq?: NonNullable<Json>
          is_product_seller?: boolean
          is_service_provider?: boolean
          notes?: string | null
          opening_time?: string
          other_service?: string | null
          postal_code?: string | null
          product_images?: NonNullable<Json>
          products_offered?: string[]
          province?: string | null
          rejection_reason?: string | null
          service_categories?: string[]
          social_media_links?: NonNullable<Json>
          status?: string
          street_address?: string | null
          suburb?: string | null
          supplier_account_id: string
          supplier_profile_id?: never
          updated_by?: string | null
          website_url?: string | null
        }
        Update: {
          address?: string | null
          business_description?: string | null
          business_logo?: string | null
          business_name?: string
          category_id?: number | null
          category_review_required?: boolean
          cell_no?: string | null
          city?: string | null
          closing_time?: string
          cover_image?: string | null
          date_created?: string
          date_updated?: string
          faq?: NonNullable<Json>
          is_product_seller?: boolean
          is_service_provider?: boolean
          notes?: string | null
          opening_time?: string
          other_service?: string | null
          postal_code?: string | null
          product_images?: NonNullable<Json>
          products_offered?: string[]
          province?: string | null
          rejection_reason?: string | null
          service_categories?: string[]
          social_media_links?: NonNullable<Json>
          status?: string
          street_address?: string | null
          suburb?: string | null
          supplier_account_id?: string
          supplier_profile_id?: never
          updated_by?: string | null
          website_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tb_supplier_profile_category_id_fkey"
            columns: ["category_id"]
            isOneToOne: false
            referencedRelation: "tb_category"
            referencedColumns: ["category_id"]
          },
          {
            foreignKeyName: "tb_supplier_profile_supplier_account_id_fkey"
            columns: ["supplier_account_id"]
            isOneToOne: true
            referencedRelation: "tb_supplier_account"
            referencedColumns: ["supplier_account_id"]
          },
        ]
      }
    }
    Views: {
      tb_public_supplier_listing: {
        Row: {
          business_description: string | null
          business_logo: string | null
          business_name: string | null
          category_name: string | null
          city: string | null
          closing_time: string | null
          cover_image: string | null
          date_created: string | null
          faq: Json | null
          is_product_seller: boolean | null
          is_service_provider: boolean | null
          opening_time: string | null
          other_service: string | null
          product_images: Json | null
          products_offered: string[] | null
          province: string | null
          service_categories: string[] | null
          social_media_links: Json | null
          supplier_account_id: string | null
          supplier_profile_id: number | null
          website_url: string | null
        }
        ComputedFields: never
        Relationships: [
          {
            foreignKeyName: "tb_supplier_profile_supplier_account_id_fkey"
            columns: ["supplier_account_id"]
            isOneToOne: true
            referencedRelation: "tb_supplier_account"
            referencedColumns: ["supplier_account_id"]
          },
        ]
      }
    }
    Functions: {
      admin_archive_enquiry: {
        Args: { _enquiry_id: number }
        Returns: undefined
      }
      admin_category_supplier_counts: {
        Args: Record<PropertyKey, never>
        Returns: {
          category_id: number
          live_count: number
          supplier_count: number
        }[]
      }
      admin_edit_enquiry: {
        Args: {
          _customer_cell: string
          _customer_email: string
          _customer_name: string
          _enquiry_id: number
          _message: string
          _subject?: string
        }
        Returns: undefined
      }
      admin_lead_kpis: {
        Args: Record<PropertyKey, never>
        Returns: {
          pending_review: number
          qualified: number
          rejected: number
          total: number
        }[]
      }
      admin_supplier_monetization: {
        Args: Record<PropertyKey, never>
        Returns: {
          has_active_subscription: boolean
          monetization_status: string
          supplier_account_id: string
          total_enquiries: number
        }[]
      }
      admin_top_profile_views: {
        Args: { _limit?: number }
        Returns: {
          business_name: string
          platform_total: number
          supplier_account_id: string
          total_views: number
          views_this_month: number
        }[]
      }
      can_supplier_receive_enquiries: {
        Args: { _supplier_account_id: string }
        Returns: boolean
      }
      get_my_lead_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          free_limit: number
          has_active_subscription: boolean
          monetization_status: string
          total_enquiries: number
        }[]
      }
      get_my_lead_summary: {
        Args: Record<PropertyKey, never>
        Returns: {
          closed: number
          in_progress: number
          pending_review: number
          qualified: number
        }[]
      }
      get_my_profile_view_stats: {
        Args: Record<PropertyKey, never>
        Returns: {
          daily: Json
          total_views: number
          views_last_month: number
          views_this_month: number
          views_this_week: number
        }[]
      }
      is_admin: { Args: { _user_id: string }; Returns: boolean }
      record_profile_view: {
        Args: { _supplier_account_id: string; _visitor_id: string }
        Returns: boolean
      }
      review_enquiry: {
        Args: {
          _decision: string
          _enquiry_id: number
          _note?: string
          _reason?: string
        }
        Returns: undefined
      }
      supplier_has_active_subscription: {
        Args: { _supplier_account_id: string }
        Returns: boolean
      }
      supplier_monetization_status: {
        Args: { _active: boolean; _total: number }
        Returns: string
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
