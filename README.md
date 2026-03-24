# 🐂 Agente 17 MLQT — Guardião da Qualidade Total

> Núcleo narrativo, comercial e operacional do **17º Mega Leilão Qualidade Total da RC Agropecuária**

---

## 📋 Sobre o Projeto

Este repositório contém o site e o agente de IA oficial do **17º Mega Leilão Qualidade Total — Rodrigo Canabrava e Convidados**.

O Agente 17 MLQT é um assistente especializado em comunicação, marketing e operação do leilão, construído sobre a plataforma [21st.dev](https://21st.dev) e hospedado com [Next.js](https://nextjs.org) + [Vercel](https://vercel.com).

---

## 🗓️ Dados Oficiais do Evento

| Campo | Informação |
|-------|-----------|
| **Evento** | 17º Mega Leilão Qualidade Total |
| **Data** | 20 de junho de 2025 — Sábado |
| **Local** | Fazenda Villa Canabrava + Tatersal Dr. Dalton Canabrava |
| **Cidade** | Bocaiúva - MG |
| **Animais** | 5.000 cabeças |
| **Leiloeiras** | Berrante Leilões + Unaí Leilões |
| **Tema** | "Pra Frente Brasil, Pra Frente Pecuária!" |
| **Instagram** | @rcagropecuaria |

---

## 🚀 Como Rodar Localmente

### Pré-requisitos
- Node.js v18+
- Conta na [21st.dev](https://21st.dev) com o agente `my-agent` deployado

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/leilaoqualidadetotal-arch/Agente-17-MLQT-.git
cd Agente-17-MLQT-

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.local.exemplo .env.local
# Edite .env.local e coloque sua chave da 21st.dev

# 4. Rode o servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

---

## 🌐 Deploy na Vercel

1. Faça fork ou push deste repositório no GitHub
2. Acesse [vercel.com](https://vercel.com) e crie uma conta gratuita
3. Clique em **"Add New Project"** → importe este repositório
4. Em **Environment Variables**, adicione:
   ```
   API_KEY_21ST = sua_chave_da_21st_dev
   ```
5. Clique em **Deploy**

Pronto! O site fica disponível 24h por dia em uma URL como `agente-17-mlqt.vercel.app`

---

## 📁 Estrutura do Projeto

```
Agente-17-MLQT/
├── app/
│   ├── api/
│   │   └── an-token/
│   │       └── route.ts      ← Rota segura de autenticação
│   ├── layout.tsx            ← Layout base com metadados SEO
│   └── page.tsx              ← Interface do chat com visual RC
├── .env.local.exemplo        ← Modelo das variáveis de ambiente
├── .gitignore
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔐 Segurança

- A chave `API_KEY_21ST` **nunca** deve ser enviada para o GitHub
- O arquivo `.env.local` está no `.gitignore`
- No Vercel, configure a chave em **Settings → Environment Variables**

---

## 🏢 Sobre a RC Agropecuária

A RC Agropecuária, liderada por Rodrigo Pinto Canabrava, é referência em pecuária de corte no Norte de Minas Gerais. Com sede na Fazenda Villa Canabrava (BR-135, KM 447,8, Bocaiúva-MG), a empresa se posiciona como pecuária moderna, sustentável e de genética superior.

**Pilares da marca:** Genética superior · Qualidade total · Eficiência produtiva · Sustentabilidade · Responsabilidade social · Bem-estar animal · Respeito às pessoas · Capricho · Compromisso

---

*Agente 17 MLQT — Guardião da Qualidade Total*
