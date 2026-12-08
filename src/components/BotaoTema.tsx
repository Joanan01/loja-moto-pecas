import { useEffect, useState } from 'react'

export function BotaoTema() {
  const [escuro, setEscuro] = useState(() => localStorage.getItem('tema-moto') !== 'claro')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', escuro)
    localStorage.setItem('tema-moto', escuro ? 'escuro' : 'claro')
  }, [escuro])

  return (
    <button className="botao-secundario" aria-label="Alternar tema" onClick={() => setEscuro(!escuro)}>
      {escuro ? 'Tema claro' : 'Tema escuro'}
    </button>
  )
}
