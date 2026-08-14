import { Check, ShoppingBag } from 'lucide-react'
import { Link } from 'react-router-dom'

const orderNumber = `#SH-${new Date().getFullYear()}-${String(
  Math.floor(1000 + Math.random() * 9000),
)}`

export function OrderConfirmation() {
  return (
    <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-green-100 text-green-700">
          <Check size={42} />
        </div>

        <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-zinc-400">
          Pedido confirmado
        </p>

        <h1 className="mt-3 text-4xl font-black tracking-tight">
          Obrigado pela sua compra!
        </h1>

        <p className="mt-5 leading-7 text-zinc-500">
          Seu pedido foi recebido com sucesso. Esta é uma
          simulação de checkout criada para o projeto Shoply.
        </p>

        <div className="mt-8 rounded-2xl bg-zinc-100 p-6">
          <p className="text-sm text-zinc-500">
            Número do pedido
          </p>

          <p className="mt-2 text-xl font-bold">
            {orderNumber}
          </p>
        </div>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3.5 font-semibold text-white transition hover:bg-zinc-700"
        >
          <ShoppingBag size={18} />
          Voltar para a loja
        </Link>
      </div>
    </main>
  )
}