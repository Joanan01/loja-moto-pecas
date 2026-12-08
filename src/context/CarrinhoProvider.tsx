import { useEffect, useReducer, type ReactNode } from 'react'
import { carrinhoReducer, type EstadoCarrinho } from './carrinhoReducer'
import { CarrinhoContext } from './carrinhoContext'

function carregar(): EstadoCarrinho {
  try {
    const salvo = localStorage.getItem('carrinho-moto')
    if (salvo) {
      const dados = JSON.parse(salvo) as EstadoCarrinho
      if (Array.isArray(dados.itens)) return dados
    }
  } catch {
    return { itens: [] }
  }
  return { itens: [] }
}

export function CarrinhoProvider({ children }: { children: ReactNode }) {
  const [estado, dispatch] = useReducer(carrinhoReducer, undefined, carregar)

  useEffect(() => {
    localStorage.setItem('carrinho-moto', JSON.stringify(estado))
  }, [estado])

  // Os valores são calculados a partir dos itens do carrinho.
  const total = estado.itens.reduce((soma, item) => soma + item.produto.preco * item.quantidade, 0)
  const quantidade = estado.itens.reduce((soma, item) => soma + item.quantidade, 0)

  return (
    <CarrinhoContext value={{ estado, dispatch, total, quantidade }}>
      {children}
    </CarrinhoContext>
  )
}
