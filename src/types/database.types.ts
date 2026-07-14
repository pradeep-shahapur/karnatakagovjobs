export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      jobs: {
        Row: {
          id: string
          title: string
          slug: string
          department: string
          sector: 'Karnataka' | 'Central' | 'Private'
          job_type: 'Full Time' | 'Part Time' | 'Contract' | 'Internship'
          posts: number | null
          salary: string | null
          locations: Json
          qualifications: Json
          categories: Json
          last_date: string | null
          official_notification_url: string | null
          official_website: string | null
          apply_online_url: string | null
          description: string | null
          is_featured: boolean
          status: 'Draft' | 'Published'
          published_at: string | null
          created_at: string
          created_by: string | null
          seo_title: string | null
          seo_description: string | null
        }
        Insert: {
          id?: string
          title: string
          slug: string
          department: string
          sector: 'Karnataka' | 'Central' | 'Private'
          job_type: 'Full Time' | 'Part Time' | 'Contract' | 'Internship'
          posts?: number | null
          salary?: string | null
          locations?: Json
          qualifications?: Json
          categories?: Json
          last_date?: string | null
          official_notification_url?: string | null
          official_website?: string | null
          apply_online_url?: string | null
          description?: string | null
          is_featured?: boolean
          status?: 'Draft' | 'Published'
          published_at?: string | null
          created_at?: string
          created_by?: string | null
          seo_title?: string | null
          seo_description?: string | null
        }
        Update: {
          id?: string
          title?: string
          slug?: string
          department?: string
          sector?: 'Karnataka' | 'Central' | 'Private'
          job_type?: 'Full Time' | 'Part Time' | 'Contract' | 'Internship'
          posts?: number | null
          salary?: string | null
          locations?: Json
          qualifications?: Json
          categories?: Json
          last_date?: string | null
          official_notification_url?: string | null
          official_website?: string | null
          apply_online_url?: string | null
          description?: string | null
          is_featured?: boolean
          status?: 'Draft' | 'Published'
          published_at?: string | null
          created_at?: string
          created_by?: string | null
          seo_title?: string | null
          seo_description?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}
