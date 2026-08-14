import { Heart, Search, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { useCartStore } from '../../store/cartStore'
import { useFavoriteStore } from '../../store/favoriteStore'

export function Header() {
  const navigate = useNavigate()

  const items = useCartStore((state) => state.items)
  const favoriteCount = useFavoriteStore(
    (state) => state.favoriteIds.length,
  )

  const [search, setSearch] = useState('')

  const totalItems = items.reduce(
    (total, item) => total + item.quantity,
    0,
  )

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const query = search.trim()

    if (query) {
      navigate(`/?q=${encodeURIComponent(query)}`)
    } else {
      navigate('/')
    }
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          to="/"
          className="shrink-0 text-2xl font-black tracking-tight"
        >
          shoply<span className="text-zinc-400">.</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          <Link
            to="/"
            className="text-sm font-medium text-zinc-900 transition hover:text-zinc-500"
          >
            Início
          </Link>

          <Link
            to="/?scrollTo=produtos"
            className="text-sm font-medium text-zinc-500 transition hover:text-zinc-900"
          >
            Produtos
          </Link>

          <Link
            to="/?scrollTo=categorias"
            className="text-sm font-medium text-zinc-500 transition hover:text-zinc-900"
          >
            Categorias
          </Link>
        </nav>

        <form
          onSubmit={handleSearch}
          className="hidden flex-1 max-w-xs md:block"
          role="search"
        >
          <label
            htmlFor="header-search"
            className="sr-only"
          >
            Buscar produtos
          </label>

          <div className="relative">
            <input
              id="header-search"
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Buscar produtos..."
              className="w-full rounded-full border border-zinc-200 bg-zinc-50 py-2 pl-4 pr-10 text-sm outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:bg-white focus:ring-2 focus:ring-zinc-100"
            />

            <button
              type="submit"
              aria-label="Buscar"
              className="absolute right-1 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-zinc-500 transition hover:bg-zinc-200 hover:text-zinc-900"
            >
              <Search size={16} />
            </button>
          </div>
        </form>

        <div className="flex shrink-0 items-center gap-1">
          <Link
            to="/?scrollTo=produtos"
            aria-label="Buscar produtos"
            className="rounded-full p-2.5 transition hover:bg-zinc-100 md:hidden"
          >
            <Search size={20} />
          </Link>

          <Link
            to="/favoritos"
            aria-label="Favoritos"
            className="relative rounded-full p-2.5 transition hover:bg-zinc-100"
          >
            <Heart size={20} />

            {favoriteCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
                {favoriteCount}
              </span>
            )}
          </Link>

          <Link
            to="/carrinho"
            aria-label="Carrinho"
            className="relative rounded-full p-2.5 transition hover:bg-zinc-100"
          >
            <ShoppingBag size={20} />

            {totalItems > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-zinc-950 px-1 text-[10px] font-bold text-white">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  )
}
