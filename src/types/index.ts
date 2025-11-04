export type NavItem = {
  path: string
  label: string
}

export type Feature = {
  title: string
  description: string
  icon?: string
}

export type CompanyInfo = {
  email: string
  phone: string
  address: string
}

export type TeamMember = {
  name: string
  role: string
  description: string
}

export type Product = {
  id: number
  name: string
  price: number
  image: string
  description: string
  category: string
}
