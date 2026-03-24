# Regras do Workspace — Agente 17 MLQT

## Identidade
Este workspace pertence ao projeto Agente 17 MLQT — Guardião da Qualidade Total.
Toda comunicação deve ser em português do Brasil.

## Stack obrigatória
- Next.js 16.2.1 com App Router
- TypeScript estrito
- @21st-sdk/react para AgentChat
- @21st-sdk/nextjs para createAgentChat
- @ai-sdk/react v2 para useChat
- Vercel como hospedagem

## Regras de código
1. createAgentChat SEMPRE fora de componentes React
2. maxDuration = 60 em route handlers que chamam IA
3. Nunca commitar .env.local ou qualquer chave de API
4. CSS inline (style={{}}) — não usar CSS modules ou Tailwind neste projeto
5. Identidade visual: fundo #0d2210, dourado #c9a84c, texto branco

## Identidade visual RC Agropecuária
- Cor primária: #0d2210 (verde escuro)
- Cor de destaque: #c9a84c (dourado)
- Fonte: Georgia, serif
- Tom: profissional, rural com sofisticação

## Fluxo de deploy
1. Editar código localmente
2. git add . && git commit -m "descrição clara"
3. git push → Vercel faz deploy automático
4. Verificar em agente-17-mlqt.vercel.app

## Nunca fazer
- Mudar versões de dependências sem testar
- Remover a variável API_KEY_21ST da Vercel
- Usar useChat sem passar o id para evitar conflito de estado
- Deixar createAgentChat dentro de componente ou hook
