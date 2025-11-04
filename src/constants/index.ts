import { NavItem, Feature, CompanyInfo, Product } from '../types'

export const NAV_ITEMS: NavItem[] = [
  { path: '/', label: 'Home' },
  { path: '/sobre', label: 'Sobre a Empresa' },
  { path: '/contato', label: 'Contato' }
]

export const COMPANY_INFO: CompanyInfo = {
  email: 'contato@empresa.com',
  phone: '(00) 0000-0000',
  address: 'Rua Exemplo, 123 - Cidade - Estado - CEP 00000-000'
}

export const COMPANY_NAME = 'Tênis Store'
export const COMPANY_YEAR = 2020
export const CURRENT_YEAR = new Date().getFullYear()

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Tênis Nike Air Max',
    price: 599.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Tênis esportivo confortável para corrida e caminhada',
    category: 'Corrida'
  },
  {
    id: 2,
    name: 'Tênis Adidas Ultraboost',
    price: 799.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Máximo desempenho e conforto para seus treinos',
    category: 'Corrida'
  },
  {
    id: 3,
    name: 'Tênis Puma RS-X',
    price: 449.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Design moderno e tecnologia de ponta',
    category: 'Casual'
  },
  {
    id: 4,
    name: 'Tênis New Balance 990',
    price: 849.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Tênis premium com máxima qualidade',
    category: 'Corrida'
  },
  {
    id: 5,
    name: 'Tênis Vans Old Skool',
    price: 349.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Estilo clássico e versátil para o dia a dia',
    category: 'Casual'
  },
  {
    id: 6,
    name: 'Tênis Asics Gel-Kayano',
    price: 699.90,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    description: 'Tecnologia Gel para máximo conforto',
    category: 'Corrida'
  }
]
