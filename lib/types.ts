export interface Ram {
  id: string
  name: string
  breed: string
  age_months: number
  weight_kg: number
  price: number
  description: string | null
  health_status: string
  is_available: boolean
  image_url: string | null
  created_at: string
  updated_at: string
}

export interface CartItem {
  id: string
  session_id: string
  ram_id: string
  quantity: number
  created_at: string
  ram?: Ram
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  phone: string | null
  message: string
  ram_id: string | null
  is_read: boolean
  created_at: string
}
