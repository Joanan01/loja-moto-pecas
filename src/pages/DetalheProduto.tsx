import { Link, useParams } from 'react-router'
import { produtos, real } from '../data/produtos'
import { useCarrinho } from '../hooks/useCarrinho'

export function DetalheProduto() {
  const { id } = useParams()
  const { dispatch } = useCarrinho()
  const produto = produtos.find(item => item.id === Number(id))

  if (!produto) {
    return (
      <section className="painel">
        <h2 className="titulo">Produto não encontrado</h2>
        <Link to="/" className="botao">Voltar ao catálogo</Link>
      </section>
    )
  }

  return (
    <section className="painel">
      <h2 className="titulo">{produto.nome}</h2>
      <div className="space-y-3">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">{produto.categoria}</p>
        <p>{produto.descricao}</p>
        <p className="text-2xl font-bold text-marca-700 dark:text-marca-300">{real(produto.preco)}</p>
        <button className="botao" onClick={() => dispatch({ tipo: 'adicionar', produto })}>Adicionar ao carrinho</button>
        <div className="flex flex-wrap gap-2">
          <Link to="/" className="botao-secundario">Voltar</Link>
          <Link to="/carrinho" className="botao-secundario">Ver carrinho</Link>
        </div>
      </div>
    </section>
  )
}
