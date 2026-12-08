import type { Produto } from '../types/produto'

export type Item = { produto: Produto; quantidade: number }
export type EstadoCarrinho = { itens: Item[] }

export type Acao =
  | { tipo: 'adicionar'; produto: Produto }
  | { tipo: 'remover'; id: number }
  | { tipo: 'alterarQuantidade'; id: number; quantidade: number }
  | { tipo: 'limpar' }

export function carrinhoReducer(estado: EstadoCarrinho, acao: Acao): EstadoCarrinho {
  switch (acao.tipo) {
    case 'adicionar': {
      const existe = estado.itens.find(item => item.produto.id === acao.produto.id)
      if (existe) {
        return {
          itens: estado.itens.map(item => item.produto.id === acao.produto.id
            ? { ...item, quantidade: item.quantidade + 1 }
            : item),
        }
      }
      return { itens: [...estado.itens, { produto: acao.produto, quantidade: 1 }] }
    }
    case 'remover':
      return { itens: estado.itens.filter(item => item.produto.id !== acao.id) }
    case 'alterarQuantidade':
      return {
        itens: estado.itens.map(item => item.produto.id === acao.id
          ? { ...item, quantidade: Math.max(1, acao.quantidade) }
          : item),
      }
    case 'limpar':
      return { itens: [] }
  }
}
