# 🚀 FinancePro - Dashboard SaaS Financeiro Ultimate

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![React](https://img.shields.io/badge/React-18.2.0-61dafb.svg)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3.3-3178c6.svg)
![Tailwind](https://img.shields.io/badge/Tailwind-3.4.0-38bdf8.svg)

Dashboard profissional de gestão de patrimônio familiar com design premium Neo-Glass, otimizado para performance mobile-first.

## ✨ Características Premium

### 🎨 Design Visual
- **Neo-Glass & Z-Index Layering**: Camadas de profundidade com glassmorphism
- **Tipografia Editorial**: Font Inter com tracking-tighter para valores monetários
- **Gradientes Customizados**: SVG gradients em gráficos Recharts
- **Micro-Animações**: Framer Motion para interações fluidas
- **Responsive Mobile-First**: Snap carousel horizontal para evitar vertical fatigue

### 🧠 Widgets Inteligentes

#### 1. **Intelligent Health Score**
- Widget circular com animação de preenchimento
- Cálculo baseado no ratio Receita/Despesa
- Estados de cor dinâmicos (Emerald/Yellow/Rose)

#### 2. **Family Member Synced Stack**
- Avatares sobrepostos com indicadores de status
- Mostra quem contribuiu no mês
- Tooltips interativos no hover

#### 3. **Main Wallet Widget**
- Fundo Dark Slate com efeito inner glow
- Saldo líquido com rendimento percentual
- Barra de progresso de patrimônio animada
- Tema dinâmico para balanço negativo

#### 4. **Notification Hub**
- Sistema de alertas dinâmicos
- Sugestões de IA para economia
- Lembretes de contas a vencer

#### 5. **Goals Tracker**
- Barras de progresso "fat" (espessas)
- Cálculo de tempo restante baseado em média
- Gradientes Safira → Emerald

#### 6. **Activity Log Pro**
- Lista de transações com ícones categóricos
- Badges de tag (Fixed/Variable)
- Micro-interação de hover para detalhes

#### 7. **SaaS Multi-Area Chart**
- Gráfico ComposedChart (Recharts)
- Área de Receita com gradiente de opacidade
- Linha tracejada de Despesa
- Tooltips flutuantes customizados

### ⚡ Performance
- **useMemo & useCallback** para memoização
- **Lazy Loading** de componentes
- **Otimizado para 60fps** em dispositivos móveis
- **Code Splitting** automático via Vite

## 🛠 Tech Stack

- **React 18.2** com TypeScript strict
- **Tailwind CSS** com variáveis customizadas
- **Recharts** para visualização de dados
- **Lucide React** para ícones (stroke-width: 2.5)
- **Framer Motion** para animações
- **Vite** para build ultra-rápido

## 📦 Instalação

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos

1. **Navegue até o diretório do projeto:**
```bash
cd "c:\Users\bruno\Downloads\planilha financeira\finance-dashboard"
```

2. **Instale as dependências:**
```bash
npm install
```

3. **Inicie o servidor de desenvolvimento:**
```bash
npm run dev
```

4. **Acesse no navegador:**
```
http://localhost:5173
```

## 🏗 Estrutura do Projeto

```
finance-dashboard/
├── src/
│   ├── components/
│   │   └── Dashboard.tsx      # Componente principal com todos os sub-componentes
│   ├── App.tsx                # Wrapper da aplicação
│   ├── main.tsx               # Entry point
│   └── index.css              # Estilos globais + Tailwind
├── index.html                 # HTML base com Google Fonts
├── tailwind.config.js         # Configuração Tailwind customizada
├── tsconfig.json              # Configuração TypeScript strict
└── vite.config.ts             # Configuração Vite
```

## 🎯 Funcionalidades Implementadas

- ✅ Dashboard completo Mobile-First
- ✅ KPI Cards com Snap Carousel
- ✅ Health Score circular animado
- ✅ Gráfico de Performance Histórica
- ✅ Notificações inteligentes
- ✅ Rastreador de Metas com progresso
- ✅ Log de Atividades com hover effects
- ✅ Family Member Stack com status online
- ✅ Main Wallet com tema dinâmico
- ✅ Floating Quick Action Button (IA)
- ✅ Empty States artísticos
- ✅ Otimizações de performance (memoization)

## 🎨 Paleta de Cores

```css
- Slate-900: Textos principais
- Emerald-600: Sucesso / Receitas
- Rose-600: Atenção / Despesas
- Safira-600: Confiança / CTAs
- Slate-50/100: Backgrounds
```

## 📱 Responsividade

- **Mobile**: Snap carousel horizontal, stacking vertical
- **Tablet**: Grid 2 colunas
- **Desktop**: Grid 3 colunas com layouts otimizados

## 🚀 Build para Produção

```bash
npm run build
```

Os arquivos otimizados serão gerados em `dist/`.

## 📄 Licença

Este projeto é proprietário e foi desenvolvido como exemplo de Dashboard SaaS premium.

---

**Desenvolvido com ❤️ usando as melhores práticas de UX/UI e Engineering**
