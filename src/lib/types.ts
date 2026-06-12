export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type PlanType = 'basic' | 'silver' | 'gold'
export type UserRole = 'admin' | 'manager' | 'analyst'
export type ExportStatus = 'pending' | 'processing' | 'completed' | 'failed'

export interface Profile {
  id: string
  email: string
  full_name: string | null
  company: string | null
  plan: PlanType
  created_at: string
  updated_at: string
}

export interface Company {
  id: string
  name: string
  country: string
  industry: string
  size: string | null
  revenue_usd: number | null
  website: string | null
  description: string | null
  created_at: string
  updated_at: string
}

export interface Executive {
  id: string
  company_id: string
  full_name: string
  position: string
  seniority: string | null
  email: string | null
  linkedin_url: string | null
  country: string
  technologies: string[] | null
  created_at: string
  updated_at: string
}

export interface List {
  id: string
  user_id: string
  name: string
  description: string | null
  created_at: string
  updated_at: string
}

export interface Notification {
  id: string
  user_id: string
  type: string
  title: string
  message: string | null
  link: string | null
  read: boolean
  created_at: string
}