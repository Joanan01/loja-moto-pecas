import { NavLink, Outlet } from 'react-router'
import { useCarrinho } from '../hooks/useCarrinho'
import { BotaoTema } from './BotaoTema'

export function Layout() {
  const { quantidade } = useCarrinho()
  const ativo = ({ isActive }: { isActive: boolean }) =>
    isActive ? 'botao' : 'botao-secundario'

  return (
    <div className="min-h-screen bg-zinc-100 px-4 py-8 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="painel">
          <h1 className="font-titulo text-3xl font-bold sm:text-4xl">
            Moto<span className="text-marca-500 dark:text-marca-300">Peças</span>
          </h1>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">Peças e acessórios para sua moto</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <nav aria-label="Menu principal" className="flex flex-wrap gap-2">
              <NavLink to="/" end className={ativo}>Catálogo</NavLink>
              <NavLink to="/carrinho" className={ativo}>Carrinho ({quantidade})</NavLink>
              <NavLink to="/sobre" className={ativo}>Sobre</NavLink>
            </nav>
            <BotaoTema />
          </div>
        </header>

        <main><Outlet /></main>

        <footer className="border-t border-zinc-300 pt-5 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          MotoPeças - Projeto acadêmico de Tecnologias para Interfaces de Aplicações Web
        </footer>
      </div>
    </div>
  )
}
