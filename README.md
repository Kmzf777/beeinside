# BeeInside

Este é um projeto Next.js com React.

## Estrutura do Projeto

```
BeeInside/
├── app/                    # App Router do Next.js
│   ├── dashboard/         # Página do dashboard
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/            # Componentes React
│   └── ui/               # Componentes de UI
├── lib/                   # Utilitários e helpers
├── types/                 # Definições de tipos TypeScript
├── public/                # Arquivos estáticos
├── package.json           # Dependências do projeto
├── next.config.js         # Configuração do Next.js
├── tailwind.config.js     # Configuração do Tailwind CSS
├── tsconfig.json          # Configuração do TypeScript
└── README.md              # Este arquivo
```

## Como executar

1. Instale as dependências:
```bash
npm install
```

2. Execute o servidor de desenvolvimento:
```bash
npm run dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## Rotas disponíveis

- `/` - Página inicial
- `/dashboard` - Página do dashboard
