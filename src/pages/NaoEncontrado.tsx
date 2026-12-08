import { Link } from 'react-router'

export function NaoEncontrado() {
  return (
    <section className="painel space-y-4">
      <h2 className="titulo">404 - Página não encontrada</h2>
      <p>Essa página não existe.</p>
      <Link to="/" className="botao">Voltar ao catálogo</Link>
    </section>
  )
}
