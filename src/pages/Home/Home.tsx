import { useEffect, useMemo, useState } from 'react'
import type { LucideIcon } from 'lucide-react'
import {
  ArrowRight,
  Footprints,
  Headphones,
  Heart,
  RefreshCcw,
  Search,
  ShieldCheck,
  Shirt,
  ShoppingBag,
  Sofa,
  Star,
  Truck,
  Watch,
} from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { products } from '../../data/products'
import { ProductCard } from '../../components/ProductCard/ProductCard'

const categoryIcons: Record<string, LucideIcon> = {
  Eletrônicos: Headphones,
  Calçados: Footprints,
  Acessórios: Watch,
  Moda: Shirt,
  Casa: Sofa,
}

export function Home() {
  const [searchParams, setSearchParams] = useSearchParams()

  const search = searchParams.get('q') ?? ''
  const category = searchParams.get('categoria') ?? 'Todos'
  const [sort, setSort] = useState('relevance')

  useEffect(() => {
    const scrollTo = searchParams.get('scrollTo')

    if (scrollTo === 'produtos' || scrollTo === 'categorias') {
      requestAnimationFrame(() => {
        document
          .getElementById(scrollTo)
          ?.scrollIntoView({ behavior: 'smooth' })
      })

      const params = new URLSearchParams(searchParams)
      params.delete('scrollTo')
      setSearchParams(params, { replace: true })
    }
  }, [searchParams, setSearchParams])

  const categories = [
    'Todos',
    ...Array.from(
      new Set(products.map((product) => product.category)),
    ),
  ]

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search
      .toLowerCase()
      .trim()

    const filtered = products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(normalizedSearch) ||
        product.description
          .toLowerCase()
          .includes(normalizedSearch)

      const matchesCategory =
        category === 'Todos' ||
        product.category === category

      return matchesSearch && matchesCategory
    })

    return [...filtered].sort((a, b) => {
      if (sort === 'price-asc') {
        return a.price - b.price
      }

      if (sort === 'price-desc') {
        return b.price - a.price
      }

      if (sort === 'rating') {
        return b.rating - a.rating
      }

      return 0
    })
  }, [search, category, sort])

  const handleSearchChange = (value: string) => {
    const params = new URLSearchParams(searchParams)
    params.delete('scrollTo')

    if (value.trim()) {
      params.set('q', value.trim())
    } else {
      params.delete('q')
    }

    setSearchParams(params, { replace: true })
  }

  const handleCategory = (item: string) => {
    const params = new URLSearchParams(searchParams)
    params.delete('scrollTo')

    if (item === 'Todos') {
      params.delete('categoria')
    } else {
      params.set('categoria', item)
    }

    setSearchParams(params, { replace: true })
  }

  const handleSort = (value: string) => {
    setSort(value)
  }

  const clearFilters = () => {
    setSort('relevance')

    const params = new URLSearchParams(searchParams)
    params.delete('q')
    params.delete('categoria')
    setSearchParams(params, { replace: true })
  }

  return (
    <main className="bg-zinc-50">
      {/* HERO */}
      <section className="relative overflow-hidden bg-zinc-950">
        <div
          aria-hidden
          className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-indigo-600/30 blur-3xl"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 py-20 lg:grid-cols-2 lg:items-center lg:py-28">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
              Bem-vindo à Shoply
            </span>

            <h1 className="mt-6 text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Produtos incríveis para o seu{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                dia a dia.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
              Encontre tecnologia, moda e acessórios
              selecionados com envio rápido, pagamento
              seguro e frete grátis em pedidos acima de{' '}
              <strong className="font-semibold text-zinc-200">
                R$ 300
              </strong>
              .
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/?scrollTo=produtos"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                Explorar produtos
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/favoritos"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                <Heart size={18} />
                Meus favoritos
              </Link>
            </div>

            <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <dt className="text-sm text-zinc-400">
                  Produtos
                </dt>

                <dd className="mt-1 text-2xl font-bold text-white">
                  {products.length}
                  <span className="text-zinc-400">+</span>
                </dd>
              </div>

              <div>
                <dt className="text-sm text-zinc-400">
                  Avaliação média
                </dt>

                <dd className="mt-1 text-2xl font-bold text-white">
                  4.7
                  <span className="text-sm text-zinc-400">
                    /5
                  </span>
                </dd>
              </div>

              <div>
                <dt className="text-sm text-zinc-400">
                  Entrega
                </dt>

                <dd className="mt-1 text-2xl font-bold text-white">
                  48h
                </dd>
              </div>
            </dl>
          </div>

          {/* COLAGEM */}
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-3xl border border-white/10">
                <img
                  src={products[0].image}
                  alt={products[0].name}
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>

              <div className="mt-10 flex flex-col gap-4">
                <div className="overflow-hidden rounded-3xl border border-white/10">
                  <img
                    src={products[1].image}
                    alt={products[1].name}
                    className="aspect-square w-full object-cover"
                  />
                </div>

                <div className="overflow-hidden rounded-3xl border border-white/10">
                  <img
                    src={products[2].image}
                    alt={products[2].name}
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-10 hidden items-center gap-2 rounded-2xl bg-white p-3 pr-4 shadow-xl sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-amber-500">
                <Star
                  size={18}
                  fill="currentColor"
                />
              </span>

              <div>
                <p className="text-sm font-bold">
                  4.8 de 5
                </p>

                <p className="text-xs text-zinc-500">
                  Avaliação dos clientes
                </p>
              </div>
            </div>

            <div className="absolute -bottom-4 right-4 hidden items-center gap-2 rounded-2xl bg-white p-3 pr-4 shadow-xl sm:flex">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                <Truck size={18} />
              </span>

              <div>
                <p className="text-sm font-bold">
                  Frete grátis
                </p>

                <p className="text-xs text-zinc-500">
                  Em pedidos acima de R$ 300
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 py-8 sm:grid-cols-3">
          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
              <Truck size={20} />
            </span>

            <div>
              <p className="font-semibold">
                Frete grátis acima de R$ 300
              </p>

              <p className="text-sm text-zinc-500">
                Para todo o Brasil
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
              <ShieldCheck size={20} />
            </span>

            <div>
              <p className="font-semibold">
                Compra 100% segura
              </p>

              <p className="text-sm text-zinc-500">
                Seus dados protegidos
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-violet-600">
              <RefreshCcw size={20} />
            </span>

            <div>
              <p className="font-semibold">
                Devolução em até 30 dias
              </p>

              <p className="text-sm text-zinc-500">
                Sem complicação
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIAS */}
      <section
        id="categorias"
        className="border-b border-zinc-200 bg-white"
      >
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Explore
            </p>

            <h2 className="mt-2 text-3xl font-black tracking-tight">
              Compre por categoria
            </h2>

            <p className="mt-2 text-zinc-500">
              Encontre o que você procura em coleções
              organizadas.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {categories
              .filter((item) => item !== 'Todos')
              .map((item) => {
                const Icon =
                  categoryIcons[item] ?? ShoppingBag

                const count = products.filter(
                  (product) =>
                    product.category === item,
                ).length

                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handleCategory(item)}
                    className={`group flex flex-col gap-4 rounded-2xl border p-6 text-left transition ${
                      category === item
                        ? 'border-zinc-950 bg-zinc-950 shadow-lg'
                        : 'border-zinc-200 bg-zinc-50 hover:-translate-y-1 hover:border-zinc-950 hover:bg-zinc-950 hover:shadow-lg'
                    }`}
                  >
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl transition ${
                        category === item
                          ? 'bg-white/10 text-white'
                          : 'bg-white text-zinc-900 group-hover:bg-white/10 group-hover:text-white'
                      }`}
                    >
                      <Icon size={22} />
                    </span>

                    <div>
                      <p
                        className={`font-bold transition ${
                          category === item
                            ? 'text-white'
                            : 'text-zinc-900 group-hover:text-white'
                        }`}
                      >
                        {item}
                      </p>

                      <p
                        className={`mt-1 text-sm transition ${
                          category === item
                            ? 'text-zinc-400'
                            : 'text-zinc-500 group-hover:text-zinc-400'
                        }`}
                      >
                        {count}{' '}
                        {count === 1
                          ? 'produto'
                          : 'produtos'}
                      </p>
                    </div>
                  </button>
                )
              })}
          </div>
        </div>
      </section>

      {/* PRODUTOS */}
      <section
        id="produtos"
        className="mx-auto max-w-7xl px-6 py-16"
      >
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Nossa coleção
          </p>

          <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl font-black tracking-tight">
                Produtos em destaque
              </h2>

              <p className="mt-2 text-zinc-500">
                Encontre exatamente o que você procura.
              </p>
            </div>

            <span className="text-sm text-zinc-500">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1
                ? 'produto encontrado'
                : 'produtos encontrados'}
            </span>
          </div>
        </div>

        {/* FILTROS */}
        <div className="mt-10 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row">
            {/* BUSCA */}
            <div className="relative flex-1">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
              />

              <label
                htmlFor="search"
                className="sr-only"
              >
                Buscar produtos
              </label>

              <input
                id="search"
                type="search"
                value={search}
                onChange={(event) =>
                  handleSearchChange(event.target.value)
                }
                placeholder="Buscar produtos..."
                className="w-full rounded-xl border border-zinc-200 py-3 pl-11 pr-4 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-100"
              />
            </div>

            {/* ORDENAÇÃO */}
            <div className="lg:w-56">
              <label
                htmlFor="sort"
                className="sr-only"
              >
                Ordenar produtos
              </label>

              <select
                id="sort"
                value={sort}
                onChange={(event) =>
                  handleSort(event.target.value)
                }
                className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-zinc-950 focus:ring-2 focus:ring-zinc-100"
              >
                <option value="relevance">
                  Mais relevantes
                </option>

                <option value="price-asc">
                  Menor preço
                </option>

                <option value="price-desc">
                  Maior preço
                </option>

                <option value="rating">
                  Melhor avaliação
                </option>
              </select>
            </div>
          </div>

          {/* CATEGORIAS */}
          <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleCategory(item)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === item
                    ? 'bg-zinc-950 text-white'
                    : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* GRID */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-zinc-100">
                <Search
                  size={28}
                  className="text-zinc-400"
                />
              </div>

              <h3 className="mt-5 text-xl font-bold text-zinc-950">
                Nenhum produto encontrado
              </h3>

              <p className="mx-auto mt-2 max-w-md text-zinc-500">
                Não encontramos produtos com os filtros
                selecionados. Tente buscar por outro termo
                ou categoria.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-700"
              >
                Limpar filtros
              </button>
            </div>
          ) : (
            filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))
          )}
        </div>
      </section>
    </main>
  )
}
