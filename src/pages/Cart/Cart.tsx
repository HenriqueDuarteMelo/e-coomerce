import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { useToastStore } from '../../store/toastStore'
import { formatCurrency } from '../../utils/currency'

export function Cart() {
  const items = useCartStore((state) => state.items)
  const removeItem = useCartStore((state) => state.removeItem)
  const updateQuantity = useCartStore(
    (state) => state.updateQuantity,
  )
  const clearCart = useCartStore((state) => state.clearCart)
  const showToast = useToastStore((state) => state.showToast)

  const handleRemoveItem = (name: string, id: number) => {
    removeItem(id)
    showToast(`${name} removido do carrinho`)
  }

  const handleClearCart = () => {
    clearCart()
    showToast('Carrinho esvaziado')
  }

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const shipping = subtotal >= 300 || subtotal === 0 ? 0 : 19.9

  const total = subtotal + shipping

  if (items.length === 0) {
    return (
      <main className="min-h-[calc(100vh-72px)] px-6 py-20">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100">
            <ShoppingBag
              size={32}
              className="text-zinc-400"
            />
          </div>

          <h1 className="mt-6 text-3xl font-bold">
            Seu carrinho está vazio
          </h1>

          <p className="mt-3 text-zinc-500">
            Parece que você ainda não adicionou nenhum produto.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
          >
            <ArrowLeft size={18} />
            Continuar comprando
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[calc(100vh-72px)] px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-zinc-900"
          >
            <ArrowLeft size={16} />
            Continuar comprando
          </Link>

          <h1 className="mt-5 text-4xl font-bold tracking-tight">
            Seu carrinho
          </h1>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <p className="text-zinc-500">
              {items.length}{' '}
              {items.length === 1
                ? 'produto no carrinho'
                : 'produtos no carrinho'}
            </p>

            <button
              type="button"
              onClick={handleClearCart}
              className="flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition hover:text-red-600"
            >
              <Trash2 size={15} />
              Limpar carrinho
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* PRODUTOS */}
          <section className="space-y-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex gap-5 rounded-2xl border border-zinc-200 bg-white p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-28 w-28 rounded-xl object-cover"
                />

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-zinc-400">
                      {item.category}
                    </p>

                    <h2 className="mt-1 font-semibold">
                      {item.name}
                    </h2>

                    <p className="mt-1 font-bold">
                      {formatCurrency(item.price)}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center rounded-lg border border-zinc-200">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1,
                          )
                        }
                        className="p-2 transition hover:bg-zinc-100"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="w-10 text-center text-sm font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1,
                          )
                        }
                        className="p-2 transition hover:bg-zinc-100"
                      >
                        <Plus size={15} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemoveItem(item.name, item.id)
                      }
                      className="flex items-center gap-1 text-sm text-zinc-400 transition hover:text-red-600"
                    >
                      <Trash2 size={16} />
                      Remover
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </section>

          {/* RESUMO */}
          <aside className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold">
              Resumo do pedido
            </h2>

            <div className="mt-6 space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Subtotal
                </span>

                <span className="font-medium">
                  {formatCurrency(subtotal)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Frete
                </span>

                <span className="font-medium">
                  {shipping === 0
                    ? 'Grátis'
                    : formatCurrency(shipping)}
                </span>
              </div>
            </div>

            {subtotal > 0 && subtotal < 300 && (
              <p className="mt-5 rounded-xl bg-zinc-100 p-3 text-xs leading-5 text-zinc-600">
                Adicione mais{' '}
                <strong>
                  {formatCurrency(300 - subtotal)}
                </strong>{' '}
                e ganhe frete grátis.
              </p>
            )}

            <div className="my-6 border-t border-zinc-200" />

            <div className="flex items-center justify-between">
              <span className="font-semibold">
                Total
              </span>

              <span className="text-2xl font-bold">
                {formatCurrency(total)}
              </span>
            </div>

            <Link
              to="/checkout"
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-zinc-950 px-5 py-3.5 font-semibold text-white transition hover:bg-zinc-700"
            >
              Finalizar compra
            </Link>
          </aside>
        </div>
      </div>
    </main>
  )
}