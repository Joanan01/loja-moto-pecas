import { Link } from 'react-router'
import { useCarrinho } from '../hooks/useCarrinho'
import { real } from '../data/produtos'

export function Carrinho() {
  const { estado, dispatch, total, quantidade } = useCarrinho()

  return (
    <section className="painel">
      <h2 className="titulo">Meu carrinho</h2>
      {estado.itens.length === 0 ? (
        <div className="space-y-4">
          <p>Seu carrinho está vazio.</p>
          <Link to="/" className="botao">Ver produtos</Link>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {estado.itens.map(({ produto, quantidade }) => (
              <article key={produto.id} className="flex flex-wrap items-center justify-between gap-4 border border-zinc-300 p-4 dark:border-zinc-700">
                <div>
                  <Link to={`/produto/${produto.id}`} className="font-bold hover:underline">{produto.nome}</Link>
                  <p className="text-sm">{real(produto.preco)} por unidade</p>
                  <p className="text-sm font-semibold">Subtotal: {real(produto.preco * quantidade)}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button className="botao-secundario" aria-label={`Diminuir quantidade de ${produto.nome}`} onClick={() => dispatch({ tipo: 'alterarQuantidade', id: produto.id, quantidade: quantidade - 1 })}>−</button>
                  <span>{quantidade}</span>
                  <button className="botao-secundario" aria-label={`Aumentar quantidade de ${produto.nome}`} onClick={() => dispatch({ tipo: 'alterarQuantidade', id: produto.id, quantidade: quantidade + 1 })}>+</button>
                  <button className="botao" aria-label={`Remover ${produto.nome}`} onClick={() => dispatch({ tipo: 'remover', id: produto.id })}>Remover</button>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-5 border-t border-zinc-300 pt-4 dark:border-zinc-700" aria-live="polite">
            <p>Quantidade de itens: {quantidade}</p>
            <p className="text-xl font-bold">Total: {real(total)}</p>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <button className="botao" onClick={() => dispatch({ tipo: 'limpar' })}>Esvaziar carrinho</button>
            <Link to="/" className="botao-secundario">Continuar comprando</Link>
          </div>
        </>
      )}
    </section>
  )
}
