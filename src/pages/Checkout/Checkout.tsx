import {
  ArrowLeft,
  Barcode,
  Check,
  CreditCard,
  Lock,
  MapPin,
  Smartphone,
  User,
} from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCartStore } from '../../store/cartStore'
import { formatCurrency } from '../../utils/currency'

const onlyNumbers = (value: string) =>
  value.replace(/\D/g, '')

const formatCPF = (value: string) => {
  const numbers = onlyNumbers(value).slice(0, 11)

  return numbers
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d)/, '$1.$2')
    .replace(/(\d{3})(\d{1,2})$/, '$1-$2')
}

const formatCEP = (value: string) => {
  const numbers = onlyNumbers(value).slice(0, 8)

  return numbers.replace(/(\d{5})(\d)/, '$1-$2')
}

const isValidCPF = (cpf: string) => {
  const numbers = onlyNumbers(cpf)

  if (numbers.length !== 11) {
    return false
  }

  if (/^(\d)\1{10}$/.test(numbers)) {
    return false
  }

  let sum = 0

  for (let i = 0; i < 9; i++) {
    sum += Number(numbers[i]) * (10 - i)
  }

  let digit = (sum * 10) % 11

  if (digit === 10) {
    digit = 0
  }

  if (digit !== Number(numbers[9])) {
    return false
  }

  sum = 0

  for (let i = 0; i < 10; i++) {
    sum += Number(numbers[i]) * (11 - i)
  }

  digit = (sum * 10) % 11

  if (digit === 10) {
    digit = 0
  }

  return digit === Number(numbers[10])
}

const paymentMethods = [
  {
    value: 'pix',
    label: 'PIX',
    description: 'Aprovação instantânea',
    icon: Smartphone,
  },
  {
    value: 'credit-card',
    label: 'Cartão de crédito',
    description: 'Até 12x sem juros',
    icon: CreditCard,
  },
  {
    value: 'boleto',
    label: 'Boleto bancário',
    description: 'Vencimento em 3 dias',
    icon: Barcode,
  },
]

const inputClassName =
  'w-full rounded-xl border border-zinc-200 px-4 py-3 outline-none transition placeholder:text-zinc-400 focus:border-zinc-950 focus:ring-2 focus:ring-zinc-100'

export function Checkout() {
  const navigate = useNavigate()

  const items = useCartStore((state) => state.items)
  const clearCart = useCartStore((state) => state.clearCart)

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [payment, setPayment] = useState('pix')

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  const shipping = subtotal >= 300 || subtotal === 0 ? 0 : 19.9

  const total = subtotal + shipping

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget

    if (!form.checkValidity()) {
      form.reportValidity()
      return
    }

    const formData = new FormData(form)

    const cpf = String(formData.get('cpf') ?? '')

    if (!isValidCPF(cpf)) {
      alert('Digite um CPF válido.')
      return
    }

    setIsSubmitting(true)

    setTimeout(() => {
      clearCart()
      navigate('/pedido-confirmado')
    }, 1000)
  }

  if (items.length === 0) {
    return (
      <main className="flex min-h-[calc(100vh-72px)] items-center justify-center px-6 py-20">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-zinc-100">
            <CreditCard
              size={32}
              className="text-zinc-500"
            />
          </div>

          <h1 className="mt-6 text-3xl font-bold">
            Seu carrinho está vazio
          </h1>

          <p className="mt-3 text-zinc-500">
            Adicione algum produto antes de continuar para
            o checkout.
          </p>

          <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-6 py-3 font-semibold text-white transition hover:bg-zinc-700"
          >
            <ArrowLeft size={18} />
            Voltar para a loja
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-[calc(100vh-72px)] bg-zinc-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <Link
          to="/carrinho"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 transition hover:text-zinc-950"
        >
          <ArrowLeft size={16} />
          Voltar para o carrinho
        </Link>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* FORMULÁRIO */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* DADOS PESSOAIS */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <User size={19} />
                </div>

                <div>
                  <h2 className="font-bold">Dados pessoais</h2>

                  <p className="text-sm text-zinc-500">
                    Informe seus dados para continuar
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium"
                  >
                    Nome completo
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    minLength={3}
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Seu nome completo"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium"
                  >
                    E-mail
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    placeholder="seu@email.com"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="cpf"
                    className="mb-2 block text-sm font-medium"
                  >
                    CPF
                  </label>

                  <input
                    id="cpf"
                    name="cpf"
                    type="text"
                    required
                    inputMode="numeric"
                    maxLength={14}
                    pattern="\d{3}\.\d{3}\.\d{3}-\d{2}"
                    placeholder="000.000.000-00"
                    onChange={(event) => {
                      event.currentTarget.value = formatCPF(
                        event.currentTarget.value,
                      )
                    }}
                    className={inputClassName}
                  />
                </div>
              </div>
            </section>

            {/* ENDEREÇO */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <MapPin size={19} />
                </div>

                <div>
                  <h2 className="font-bold">
                    Endereço de entrega
                  </h2>

                  <p className="text-sm text-zinc-500">
                    Para onde devemos enviar seu pedido?
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2">
                <div>
                  <label
                    htmlFor="cep"
                    className="mb-2 block text-sm font-medium"
                  >
                    CEP
                  </label>

                  <input
                    id="cep"
                    name="cep"
                    type="text"
                    required
                    inputMode="numeric"
                    maxLength={9}
                    pattern="\d{5}-\d{3}"
                    placeholder="00000-000"
                    onChange={(event) => {
                      event.currentTarget.value = formatCEP(
                        event.currentTarget.value,
                      )
                    }}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="city"
                    className="mb-2 block text-sm font-medium"
                  >
                    Cidade
                  </label>

                  <input
                    id="city"
                    name="city"
                    type="text"
                    required
                    minLength={2}
                    maxLength={60}
                    autoComplete="address-level2"
                    placeholder="São Paulo"
                    className={inputClassName}
                  />
                </div>

                <div className="md:col-span-2">
                  <label
                    htmlFor="address"
                    className="mb-2 block text-sm font-medium"
                  >
                    Endereço
                  </label>

                  <input
                    id="address"
                    name="address"
                    type="text"
                    required
                    minLength={3}
                    maxLength={150}
                    autoComplete="street-address"
                    placeholder="Rua, avenida..."
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="number"
                    className="mb-2 block text-sm font-medium"
                  >
                    Número
                  </label>

                  <input
                    id="number"
                    name="number"
                    type="text"
                    required
                    inputMode="numeric"
                    pattern="[0-9]+"
                    onInput={(event) => {
                      event.currentTarget.value =
                        event.currentTarget.value.replace(
                          /\D/g,
                          '',
                        )
                    }}
                    placeholder="123"
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label
                    htmlFor="complement"
                    className="mb-2 block text-sm font-medium"
                  >
                    Complemento
                  </label>

                  <input
                    id="complement"
                    name="complement"
                    type="text"
                    placeholder="Apto, bloco..."
                    className={inputClassName}
                  />
                </div>
              </div>
            </section>

            {/* PAGAMENTO */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <CreditCard size={19} />
                </div>

                <div>
                  <h2 className="font-bold">
                    Forma de pagamento
                  </h2>

                  <p className="text-sm text-zinc-500">
                    Escolha uma forma de pagamento
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon
                  const isSelected = payment === method.value

                  return (
                    <label
                      key={method.value}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 transition ${
                        isSelected
                          ? 'border-zinc-950 bg-zinc-950 text-white shadow-lg'
                          : 'border-zinc-200 hover:border-zinc-950'
                      }`}
                    >
                      <input
                        type="radio"
                        name="payment"
                        value={method.value}
                        checked={isSelected}
                        onChange={() =>
                          setPayment(method.value)
                        }
                        className="sr-only"
                      />

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition ${
                          isSelected
                            ? 'bg-white/10 text-white'
                            : 'bg-zinc-100 text-zinc-600'
                        }`}
                      >
                        <Icon size={20} />
                      </span>

                      <span>
                        <span className="block text-sm font-semibold">
                          {method.label}
                        </span>

                        <span
                          className={`block text-xs ${
                            isSelected
                              ? 'text-zinc-400'
                              : 'text-zinc-500'
                          }`}
                        >
                          {method.description}
                        </span>
                      </span>
                    </label>
                  )
                })}
              </div>
            </section>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-zinc-950 px-6 py-4 font-semibold text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                  Processando pedido...
                </>
              ) : (
                <>
                  <Lock size={18} />
                  Finalizar pedido
                </>
              )}
            </button>
          </form>

          {/* RESUMO */}
          <aside className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 lg:sticky lg:top-28">
            <h2 className="text-xl font-bold">
              Resumo do pedido
            </h2>

            <div className="mt-6 space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-16 w-16 rounded-xl object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">
                      {item.name}
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      {item.quantity}x{' '}
                      {formatCurrency(item.price)}
                    </p>
                  </div>

                  <span className="text-sm font-semibold">
                    {formatCurrency(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="my-6 border-t border-zinc-200" />

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-500">Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500">Frete</span>
                <span>
                  {shipping === 0
                    ? 'Grátis'
                    : formatCurrency(shipping)}
                </span>
              </div>
            </div>

            <div className="my-6 border-t border-zinc-200" />

            <div className="flex items-center justify-between">
              <span className="font-semibold">Total</span>

              <span className="text-2xl font-bold">
                {formatCurrency(total)}
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-50 p-3 text-xs text-emerald-700">
              <Check size={16} />
              Compra 100% segura
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
