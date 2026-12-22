import { useEffect, useState, type FormEvent } from 'react'

type Product = { id: number; sku: string; name: string; price: number }

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('/api/v1/products')
  if (!res.ok) throw new Error('No se pudo cargar la lista')
  return res.json()
}

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [form, setForm] = useState({ sku: '', name: '', price: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError('No se pudo cargar la lista'))
  }, [])

  useEffect(() => {
    fetchProducts()
      .then(setProducts)
      .catch(() => setError('No se pudo cargar la lista'))
  }, [])

  async function save(e: FormEvent) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/v1/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form, price: Number(form.price) }),
    })
    if (!res.ok) return setError(res.status === 409 ? 'SKU repetido' : 'Revisa los datos')
    setForm({ sku: '', name: '', price: '' })
    fetchProducts()
      .then(setProducts)
      .catch(() => setError('No se pudo cargar la lista'))
  }

  return (
    <main>
      <h1>Productos</h1>
      <form onSubmit={save}>
        <input placeholder="SKU" required value={form.sku}
          onChange={e => setForm({ ...form, sku: e.target.value })} />
        <input placeholder="Nombre" required value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Precio" type="number" min="0" step="0.01" required value={form.price}
          onChange={e => setForm({ ...form, price: e.target.value })} />
        <button>Guardar</button>
      </form>
      {error && <p>{error}</p>}
      <table>
        <thead><tr><th>SKU</th><th>Nombre</th><th>Precio</th></tr></thead>
        <tbody>
          {products.map(p => (
            <tr key={p.id}><td>{p.sku}</td><td>{p.name}</td><td>{p.price}</td></tr>
          ))}
        </tbody>
      </table>
    </main>
  )
}