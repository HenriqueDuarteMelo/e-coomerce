import { Link } from 'react-router-dom'
import { products } from '../../data/products'
import { Heart, ShoppingBag } from 'lucide-react'

export function Footer() {
  const categories = Array.from(
    new Set(products.map((product) => product.category)),
  )

  return (
    <footer className="border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              to="/"
              className="text-2xl font-black tracking-tight"
            >
              shoply<span className="text-zinc-400">.</span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-500">
              Loja demonstrativa construída com React,
              TypeScript e Tailwind CSS. Um projeto
              open-source ideal para conhecer boas práticas
              de front-end.
            </p>

            <div className="mt-6 flex items-center gap-2 text-xs text-zinc-400">
              <span className="inline-flex h-2 w-2 rounded-full bg-green-500" />
              Loja simulada · sem cobranças reais
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900">
              Navegação
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-zinc-500">
              <li>
                <Link
                  to="/"
                  className="transition hover:text-zinc-900"
                >
                  Início
                </Link>
              </li>

              <li>
                <Link
                  to="/?scrollTo=produtos"
                  className="transition hover:text-zinc-900"
                >
                  Produtos
                </Link>
              </li>

              <li>
                <Link
                  to="/carrinho"
                  className="transition hover:text-zinc-900"
                >
                  Carrinho
                </Link>
              </li>

              <li>
                <Link
                  to="/favoritos"
                  className="transition hover:text-zinc-900"
                >
                  Favoritos
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-zinc-900">
              Categorias
            </h3>

            <ul className="mt-4 space-y-3 text-sm text-zinc-500">
              {categories.map((category) => (
                <li key={category}>
                  <Link
                    to={`/?scrollTo=produtos&categoria=${encodeURIComponent(category)}`}
                    className="transition hover:text-zinc-900"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-100 pt-8 sm:flex-row">
          <p className="text-sm text-zinc-400">
            © {new Date().getFullYear()} Shoply. Projeto E-commerce.
          </p>

          <div className="flex items-center gap-5 text-zinc-400">
            <Link
              to="/favoritos"
              aria-label="Favoritos"
              className="transition hover:text-zinc-900"
            >
              <Heart size={18} />
            </Link>

            <Link
              to="/carrinho"
              aria-label="Carrinho"
              className="transition hover:text-zinc-900"
            >
              <ShoppingBag size={18} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
