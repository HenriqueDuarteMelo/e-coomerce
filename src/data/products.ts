import type { Product } from '../types/product'
import headphones from '../assets/products/headphones.jpg'
import watch from '../assets/products/watch.jpg'
import footprints from '../assets/products/footprints.jpg'
import backpack from '../assets/products/backpack.jpg'
import camera from '../assets/products/camera.jpg'
import keyboard from '../assets/products/keyboard.jpg'
import glasses from '../assets/products/glasses.jpg'
import cupSoda from '../assets/products/cup-soda.jpg'
import wind from '../assets/products/wind.jpg'
import shirt from '../assets/products/shirt.jpg'
import armchair from '../assets/products/armchair.jpg'
import lamp from '../assets/products/lamp.jpg'

export const products: Product[] = [
  {
    id: 1,
    name: 'Fone Bluetooth Pro',
    description:
      'Fone sem fio com cancelamento de ruído ativo e bateria de longa duração para acompanhar seu dia.',
    price: 299.9,
    image: headphones,
    category: 'Eletrônicos',
    rating: 4.8,
    stock: 15,
  },
  {
    id: 2,
    name: 'Smartwatch Active',
    description:
      'Smartwatch moderno para acompanhar exercícios, sono e notificações direto no pulso.',
    price: 449.9,
    image: watch,
    category: 'Eletrônicos',
    rating: 4.7,
    stock: 12,
  },
  {
    id: 3,
    name: 'Tênis Urban',
    description:
      'Tênis casual confortável com solado leve, ideal para o dia a dia na cidade.',
    price: 279.9,
    image: footprints,
    category: 'Calçados',
    rating: 4.6,
    stock: 20,
  },
  {
    id: 4,
    name: 'Mochila Essential',
    description:
      'Mochila resistente e espaçosa, perfeita para trabalho, estudos e viagens.',
    price: 189.9,
    image: backpack,
    category: 'Acessórios',
    rating: 4.5,
    stock: 18,
  },
  {
    id: 5,
    name: 'Câmera Mirrorless',
    description:
      'Câmera compacta com sensor full frame para fotos profissionais em qualquer lugar.',
    price: 2899.9,
    image: camera,
    category: 'Eletrônicos',
    rating: 4.9,
    stock: 8,
  },
  {
    id: 6,
    name: 'Teclado Mecânico RGB',
    description:
      'Teclado mecânico com switches silenciosos, retroiluminação RGB e corpo em alumínio.',
    price: 349.9,
    image: keyboard,
    category: 'Eletrônicos',
    rating: 4.7,
    stock: 10,
  },
  {
    id: 7,
    name: 'Óculos de Sol Urban',
    description:
      'Óculos de sol com proteção UV400 e armação leve para todos os estilos.',
    price: 159.9,
    image: glasses,
    category: 'Acessórios',
    rating: 4.4,
    stock: 25,
  },
  {
    id: 8,
    name: 'Garrafa Térmica 1L',
    description:
      'Garrafa térmica inox que mantém bebidas quentes ou geladas por até 12 horas.',
    price: 89.9,
    image: cupSoda,
    category: 'Acessórios',
    rating: 4.6,
    stock: 30,
  },
  {
    id: 9,
    name: 'Jaqueta Corta-Vento',
    description:
      'Jaqueta leve e impermeável, ideal para encarar o frio com muito estilo.',
    price: 329.9,
    image: wind,
    category: 'Moda',
    rating: 4.5,
    stock: 14,
  },
  {
    id: 10,
    name: 'Camiseta Essential',
    description:
      'Camiseta básica em algodão premium com caimento confortável e durável.',
    price: 69.9,
    image: shirt,
    category: 'Moda',
    rating: 4.7,
    stock: 40,
  },
  {
    id: 11,
    name: 'Cadeira de Escritório',
    description:
      'Cadeira ergonômica com apoio lombar ajustável para longas horas de trabalho.',
    price: 799.9,
    image: armchair,
    category: 'Casa',
    rating: 4.8,
    stock: 6,
  },
  {
    id: 12,
    name: 'Luminária de Mesa',
    description:
      'Luminária de design minimalista com luz ajustável e temperatura de cor regulável.',
    price: 139.9,
    image: lamp,
    category: 'Casa',
    rating: 4.5,
    stock: 16,
  },
]
