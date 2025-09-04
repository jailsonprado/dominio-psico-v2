# Domínio Psico v2

Uma plataforma inteligente para psicologia construída com tecnologias modernas.

## 🚀 Stack Tecnológica

- **React 18** + **Vite** - Framework e bundler
- **TypeScript** - Tipagem estática
- **TailwindCSS** - Estilização
- **Firebase** - Autenticação, Firestore e Storage
- **React Router DOM** - Roteamento
- **PapaParse** - Conversão CSV para JSON
- **pnpm** - Gerenciador de pacotes

## 📁 Estrutura do Projeto

```
src/
  assets/          # Imagens, ícones
  components/      # Componentes reutilizáveis (Button, Input, Header)
  features/        # Módulos do sistema (auth, etc.)
  hooks/           # Hooks customizados
  pages/           # Páginas principais (LoginPage, DashboardPage)
  services/        # Firebase, APIs
  utils/           # Funções utilitárias (csvUtils)
  App.tsx
  main.tsx
```

## 🛠️ Configuração Inicial

### 1. Instalar dependências

```bash
pnpm install
```

### 2. Configurar Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
2. Copie o arquivo `.env.example` para `.env`
3. Preencha as variáveis de ambiente com suas credenciais do Firebase

### 3. Executar o projeto

```bash
pnpm run dev
```

O projeto estará disponível em `http://localhost:5173/`

## 📦 Scripts Disponíveis

- `pnpm run dev` - Inicia o servidor de desenvolvimento
- `pnpm run build` - Build para produção
- `pnpm run preview` - Preview do build de produção
- `pnpm run lint` - Executa o linter

## 🔧 Configurações

### TailwindCSS

O projeto usa TailwindCSS v4 com PostCSS. A configuração está em:

- `tailwind.config.js`
- `postcss.config.cjs`
- `src/index.css` (com as diretivas do Tailwind)

### Firebase

A configuração do Firebase está em `src/services/firebase.ts`. As variáveis de ambiente necessárias estão documentadas no `.env.example`.

### TypeScript

Configurado com ESLint para manter a qualidade do código.

## 🎯 Funcionalidades

- ✅ Autenticação com Firebase
- ✅ Estrutura modular de componentes
- ✅ Roteamento com React Router
- ✅ Utilitários para manipulação de CSV
- ✅ Interface moderna com TailwindCSS
- ✅ TypeScript para melhor DX

## 📝 Próximos Passos

1. Implementar autenticação completa no AuthProvider
2. Criar mais páginas e componentes
3. Integrar com Firestore para dados
4. Implementar upload de arquivos CSV
5. Adicionar mais funcionalidades específicas da psicologia

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -am 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
