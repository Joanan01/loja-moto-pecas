import type { Produto } from '../types/produto'

export const produtos: Produto[] = [
  { id: 1, nome: 'Capacete fechado', preco: 289.90, categoria: 'Acessórios', descricao: 'Capacete fechado com viseira transparente para uso no dia a dia.' },
  { id: 2, nome: 'Luvas para moto', preco: 79.90, categoria: 'Acessórios', descricao: 'Par de luvas com proteção nas articulações e ajuste no punho.' },
  { id: 3, nome: 'Retrovisores', preco: 89.90, categoria: 'Peças', descricao: 'Par de retrovisores pretos. Confira a compatibilidade com sua moto.' },
  { id: 4, nome: 'Manetes', preco: 59.90, categoria: 'Peças', descricao: 'Par de manetes de freio e embreagem em acabamento preto.' },
  { id: 5, nome: 'Filtro de óleo', preco: 34.90, categoria: 'Manutenção', descricao: 'Filtro de óleo para troca periódica conforme o modelo da moto.' },
  { id: 6, nome: 'Vela de ignição', preco: 29.90, categoria: 'Manutenção', descricao: 'Vela de ignição para manutenção do motor. Consulte o modelo correto.' },
  { id: 7, nome: 'Kit relação', preco: 219.90, categoria: 'Peças', descricao: 'Kit com corrente, coroa e pinhão para substituição da transmissão.' },
  { id: 8, nome: 'Pastilhas de freio', preco: 64.90, categoria: 'Manutenção', descricao: 'Jogo de pastilhas para freio a disco, conforme a compatibilidade da moto.' },
]

export function real(valor: number) {
  return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}
