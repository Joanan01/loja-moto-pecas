import { BrowserRouter, Routes, Route } from 'react-router'
import { Layout } from './components/Layout'
import { Catalogo } from './pages/Catalogo'
import { DetalheProduto } from './pages/DetalheProduto'
import { Carrinho } from './pages/Carrinho'
import { Sobre } from './pages/Sobre'
import { NaoEncontrado } from './pages/NaoEncontrado'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Catalogo />} />
          <Route path="/produto/:id" element={<DetalheProduto />} />
          <Route path="/carrinho" element={<Carrinho />} />
          <Route path="/sobre" element={<Sobre />} />
          <Route path="*" element={<NaoEncontrado />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
