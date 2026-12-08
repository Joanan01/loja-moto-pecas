import { useState } from 'react'
import { CardProduto } from '../components/CardProduto'
import { produtos } from '../data/produtos'

export function Catalogo() {
  const [busca, setBusca] = useState('')
  const [categoria, setCategoria] = useState('Todas')
  const categorias = ['Todas', 'Acessórios', 'Peças', 'Manutenção']

  const filtrados = produtos.filter(produto =>
    produto.nome.toLowerCase().includes(busca.trim().toLowerCase()) &&
    (categoria === 'Todas' || produto.categoria === categoria)
  )

  return (
    <section className="painel">
      <h2 className="titulo">Catálogo de produtos</h2>
      <div className="mb-5 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="busca" className="mb-1 block text-sm">Buscar produto</label>
          <input id="busca" className="campo" type="search" placeholder="Nome do produto" value={busca} onChange={e => setBusca(e.target.value)} />
        </div>
        <div>
          <label htmlFor="categoria" className="mb-1 block text-sm">Categoria</label>
          <select id="categoria" className="campo" value={categoria} onChange={e => setCategoria(e.target.value)}>
            {categorias.map(item => <option key={item}>{item}</option>)}
          </select>
        </div>
      </div>
      <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400" aria-live="polite">{filtrados.length} produto(s) encontrado(s)</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtrados.map(produto => <CardProduto key={produto.id} produto={produto} />)}
      </div>
      {filtrados.length === 0 && <p>Nenhum produto encontrado.</p>}
    </section>
  )
}
