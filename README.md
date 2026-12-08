# MotoPeças

Loja fictícia de peças e acessórios para motocicletas feita para a Atividade 4 de Tecnologias para Interfaces de Aplicações Web.

O catálogo usa cards de texto, sem imagens de produtos, com tema preto, cinza e vermelho e alternativa clara.

## Tecnologias

React, TypeScript, React Router, Tailwind CSS v4 e Vite.

## Como executar

É necessário ter o Node.js instalado (versão 22 recomendada).

```bash
npm install
npm run dev
```

Abra o endereço que aparecer no terminal.

## Funcionalidades

- Catálogo com oito produtos, busca por nome e filtro por categoria.
- Página de detalhes usando o ID da URL.
- Carrinho com Context e useReducer para adicionar, remover, alterar quantidade e limpar.
- Total e quantidade calculados a partir dos itens.
- Carrinho e tema salvos no localStorage.
- Tema claro e escuro, layout responsivo e página 404.

## Rotas

- `/` - catálogo
- `/produto/:id` - detalhes
- `/carrinho` - carrinho
- `/sobre` - sobre a loja
- `*` - página 404

## Build

```bash
npm run build
npm run preview
```

## Publicação

Site publicado: **[https://loja-moto-pecas-github.vercel.app/]**

Para publicar na Vercel, envie o projeto para o GitHub e importe o repositório na Vercel. Use o framework Vite, comando `npm run build` e diretório de saída `dist`. O arquivo `vercel.json` já está configurado para as rotas. Também há a opção de publicar na Netlify (com `public/_redirects`).

## Prints

Após executar o projeto, tire prints do catálogo e do carrinho. Crie uma pasta `prints` e salve as imagens como `catalogo.png` e `carrinho.png`. Descomente as linhas abaixo quando adicionar os arquivos.

## Prints

### Catálogo
![Catálogo](prints/catalogo.png)

### Carrinho
![Carrinho](prints/carrinho.png)