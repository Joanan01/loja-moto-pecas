import { Link } from 'react-router'
import { real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'
import type { Produto } from '../types/produto'

export function CardProduto({ produto }: { produto: Produto }) {
  const { dispatch } = useCarrinho()

  return (
    <article className="flex flex-col border border-zinc-300 bg-zinc-50 p-4 dark:border-zinc-800 dark:bg-zinc-950">
      <span className="text-sm text-zinc-600 dark:text-zinc-400">{produto.categoria}</span>
      <h3 className="mt-1 text-lg font-bold">{produto.nome}</h3>
      <p className="mb-4 mt-2 font-semibold text-marca-700 dark:text-marca-300">{real(produto.preco)}</p>
      <div className="mt-auto flex flex-wrap gap-2">
        <Link to={`/produto/${produto.id}`} className="botao-secundario" aria-label={`Detalhes de ${produto.nome}`}>Detalhes</Link>
        <button className="botao" aria-label={`Adicionar ${produto.nome} ao carrinho`} onClick={() => dispatch({ tipo: 'adicionar', produto })}>Adicionar</button>
      </div>
    </article>
  )
}
