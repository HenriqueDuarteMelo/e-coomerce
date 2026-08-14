import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Star,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useState } from 'react'
import { products } from '../../data/products'
import { useCartStore } from '../../store/cartStore'
import { useToastStore } from '../../store/toastStore'
import { formatCurrency } from '../../utils/currency'

export function ProductDetails() {
  const { id } = useParams()

  const product = products.find(
    (item) => item.id === Number(id),
  )

  const addItem = useCartStore((state) => state.addItem)
  const showToast = useToastStore((state) => state.showToast)

  const [quantity, setQuantity] = useState(1)

  if (!product) {
    return (
      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold">
            Produto não encontrado
          </h1>

          <p className="mt-3 text-zinc-500">
            O produto que você está procurando não existe.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
          >
            <ArrowLeft size={18} />
            Voltar para a loja
          </Link>
        </div>
      </main>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem(product)
    }

    showToast(
      quantity === 1
        ? `${product.name} adicionado ao carrinho`
        : `${quantity}x ${product.name} adicionado ao carrinho`,
    )
  }

  const increaseQuantity = () => {
    setQuantity((current) =>
      Math.min(current + 1, product.stock),
    )
  }

  const decreaseQuantity = () => {
    setQuantity((current) =>
      Math.max(current - 1, 1),
    )
  }

  return (
    <main className="min-h-[calc(100vh-72px)] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-zinc-950"
        >
          <ArrowLeft size={16} />
          Voltar para produtos
        </Link>

        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          {/* IMAGEM */}
          <div className="overflow-hidden rounded-3xl bg-zinc-100">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-square h-full w-full object-cover"
            />
          </div>

          {/* INFORMAÇÕES */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-medium uppercase tracking-wider text-zinc-400">
              {product.category}
            </p>

            <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">
              {product.name}
            </h1>

            <div className="mt-5 flex items-center gap-2">
              <div className="flex items-center gap-1">
                <Star
                  size={18}
                  fill="currentColor"
                />

                <span className="font-semibold">
                  {product.rating}
                </span>
              </div>

              <span className="text-zinc-400">
                •
              </span>

              <span className="text-sm text-zinc-500">
                Avaliação dos clientes
              </span>
            </div>

            <p className="mt-8 text-3xl font-bold">
              {formatCurrency(product.price)}
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-zinc-500">
              {product.description}
            </p>

            <div className="mt-8 rounded-2xl bg-zinc-100 p-5">
              <p className="text-sm font-medium">
                Disponibilidade
              </p>

              <p className="mt-1 text-sm text-zinc-500">
                {product.stock} unidades disponíveis
              </p>
            </div>

            {/* QUANTIDADE */}
            <div className="mt-8">
              <p className="mb-3 text-sm font-semibold">
                Quantidade
              </p>

              <div className="flex w-fit items-center rounded-xl border border-zinc-200 bg-white">
                <button
                  type="button"
                  onClick={decreaseQuantity}
                  disabled={quantity <= 1}
                  className="p-3 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Minus size={18} />
                </button>

                <span className="w-12 text-center font-semibold">
                  {quantity}
                </span>

                <button
                  type="button"
                  onClick={increaseQuantity}
                  disabled={quantity >= product.stock}
                  className="p-3 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Plus size={18} />
                </button>
              </div>
            </div>

            {/* BOTÕES */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleAddToCart}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 py-4 font-semibold text-white transition hover:bg-zinc-700"
              >
                <ShoppingCart size={19} />
                Adicionar ao carrinho
              </button>

              <Link
                to="/carrinho"
                className="flex items-center justify-center rounded-xl border border-zinc-200 px-6 py-4 font-semibold transition hover:bg-zinc-100"
              >
                Ver carrinho
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}