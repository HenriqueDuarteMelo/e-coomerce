import { Heart, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { ProductCard } from '../../components/ProductCard/ProductCard'
import { useFavoriteStore } from '../../store/favoriteStore'

export function Favorites() {
  const favoriteIds = useFavoriteStore(
    (state) => state.favoriteIds,
  )

  const favoriteProducts = products.filter((product) =>
    favoriteIds.includes(product.id),
  )

  if (favoriteProducts.length === 0) {
    return (
      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center bg-zinc-50 px-6 py-20">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white shadow-sm">
            <Heart
              size={34}
              className="text-zinc-400"
            />
          </div>

          <h1 className="mt-6 text-3xl font-black tracking-tight">
            Seus favoritos estão vazios
          </h1>

          <p className="mt-3 text-zinc-500">
            Clique no coração dos produtos que você
            gostaria de guardar para depois.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
          >
            <ShoppingBag size={18} />
            Explorar produtos
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-zinc-400">
            Sua coleção
          </p>

          <h1 className="mt-2 text-4xl font-black tracking-tight">
            Meus favoritos
          </h1>

          <p className="mt-3 text-zinc-500">
            {favoriteProducts.length}{' '}
            {favoriteProducts.length === 1
              ? 'produto salvo'
              : 'produtos salvos'}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {favoriteProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </main>
  )
}