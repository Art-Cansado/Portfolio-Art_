# Art_ — Portfólio de Arthur Sarges

Portfólio de projetos desenvolvidos em 2026, com foco em soluções para educação, cidades, dados e logística. A interface foi construída com React, Vite, Tailwind CSS e React Router. A página **GitHub** consome a API pública do GitHub para listar repositórios reais da conta [Art-Cansado](https://github.com/Art-Cansado).

## Acesso

- Código: https://github.com/Art-Cansado/Portfolio-Art_
- Deploy: https://portfolio-art-five.vercel.app/
- Protótipo editável no Figma Make: https://www.figma.com/make/CgJoVBuDfFMby5cSFbUEtG

## Projetos apresentados

- **Manual de Sobrevivência do Aluno da CEUMA:** guia de orientação e informações institucionais, com pesquisa de campo e validação do protótipo.
- **Aqualert:** informação local sobre alagamentos, com mapa, relatos e acompanhamento para apoiar decisões.
- **Adequa:** inventário de dados, fluxo de validação, rastreabilidade e dashboards.
- **PortOps:** gestão portuária da equipe Evereste, com dashboard e comunicação operacional.

As descrições se baseiam nos materiais de apresentação fornecidos. As tecnologias de cada projeto só são identificadas quando constam desses materiais.

## Tecnologias e organização

React, Vite, Tailwind CSS v4, React Router, Context API, Fetch API e JavaScript.

```text
src/
  components/  # Layout, Header, Footer, Button e Card
  pages/       # Início, Projetos, Detalhes, Sobre, GitHub e Contato
  services/    # Cliente da API pública do GitHub
  contexts/    # Estado global do tema
  hooks/       # Acesso ao tema e estado da API
  data/        # Conteúdo dos quatro projetos
```

O escopo é apresentar os projetos reais, permitir navegar entre páginas e detalhes, acessar contatos válidos, alternar o tema com preferência persistida e consultar repositórios por uma API pública. O site não depende de uma chave privada de API.

## Rodar localmente

Requisitos: Node.js 20.19+ ou 22.12+ e npm.

```bash
npm install
npm run dev
```

Abra o endereço mostrado pelo Vite. Para verificar a versão de produção:

```bash
npm run lint
npm run build
npm run preview
```

## Publicação

O build foi publicado na Vercel. O `vercel.json` reescreve as URLs para `index.html`, permitindo abrir rotas internas diretamente. O arquivo `public/_redirects` atende ao mesmo caso na Netlify. A conexão automática entre a conta GitHub e a Vercel ainda não foi habilitada; esta publicação foi feita diretamente a partir dos arquivos do projeto.

## Capturas de tela

As capturas de desktop e celular serão acrescentadas após a verificação do deploy.

## Reflexões

**Por que separar `pages`, `components` e `services`?** As páginas organizam cada tela e seu fluxo; componentes concentram elementos usados em vários lugares; serviços isolam a comunicação com APIs. Quando o projeto cresce, essa divisão evita repetir código e permite mudar uma parte sem espalhar alterações pelas demais.

**Qual o impacto de documentar e publicar um projeto?** Um site funcional mostra o resultado para qualquer pessoa, enquanto o repositório revela como ele foi construído. O README costuma ser a primeira leitura de quem avalia o projeto porque apresenta o propósito, as escolhas técnicas, as instruções de execução e o acesso ao produto em poucos minutos.

## Contato

- E-mail: [arthursarges5@gmail.com](mailto:arthursarges5@gmail.com)
- GitHub: [Art-Cansado](https://github.com/Art-Cansado)
