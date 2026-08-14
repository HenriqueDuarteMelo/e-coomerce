import { Heart, ShoppingCart, Star } from 'lucide-react'
import type { Product } from '../../types/product'
import { useCartStore } from '../../store/cartStore'
import { useFavoriteStore } from '../../store/favoriteStore'
import { useToastStore } from '../../store/toastStore'
import { formatCurrency } from '../../utils/currency'
import { Link } from 'react-router-dom'

interface ProductCardProps {
  product: Product
}

export function ProductCard({
  product,
}: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem)
  const showToast = useToastStore((state) => state.showToast)

  const toggleFavorite = useFavoriteStore(
    (state) => state.toggleFavorite,
  )

  const isFavorite = useFavoriteStore((state) =>
    state.favoriteIds.includes(product.id),
  )

  const handleAddToCart = () => {
    addItem(product)
    showToast(`${product.name} adicionado ao carrinho`)
  }

  return (
    <article className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative">
        <Link
          to={`/produtos/${product.id}`}
          className="block aspect-square overflow-hidden bg-zinc-100"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>

        <button
          type="button"
          onClick={(event) => {
            event.preventDefault()
            event.stopPropagation()

            toggleFavorite(product.id)
          }}
          aria-label={
            isFavorite
              ? `Remover ${product.name} dos favoritos`
              : `Adicionar ${product.name} aos favoritos`
          }
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 shadow-sm backdrop-blur transition hover:scale-110"
        >
          <Heart
            size={20}
            fill={isFavorite ? 'currentColor' : 'none'}
            className={
              isFavorite
                ? 'text-red-500'
                : 'text-zinc-700'
            }
          />
        </button>
      </div>

      <div className="p-5">
        <p className="text-xs font-medium uppercase tracking-wider text-zinc-400">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-bold text-zinc-900">
          <Link
            to={`/produtos/${product.id}`}
            className="transition hover:text-zinc-500"
          >
            {product.name}
          </Link>
        </h3>

        <div className="mt-2 flex items-center gap-1 text-sm text-zinc-600">
          <Star
            size={15}
            fill="currentColor"
          />

          <span>{product.rating}</span>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3">
          <span className="text-xl font-bold">
            {formatCurrency(product.price)}
          </span>

          <button
            type="button"
            onClick={handleAddToCart}
            className="flex items-center gap-2 rounded-xl bg-zinc-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-zinc-700 active:scale-95"
          >
            <ShoppingCart size={16} />
            Adicionar
          </button>
        </div>
      </div>
    </article>
  )
}