---
name: agente-17-mlqt
description: Use para qualquer tarefa relacionada ao projeto Agente 17 MLQT, RC Agropecuária, 17º Mega Leilão Qualidade Total, Next.js, 21st-sdk, Vercel ou qualquer modificação no repositório leilaoqualidadetotal-arch/Agente-17-MLQT-
---

# Skill: Agente 17 MLQT

## Repositório
https://github.com/leilaoqualidadetotal-arch/Agente-17-MLQT-.git

## Site em produção
https://agente-17-mlqt.vercel.app

## Contexto do evento
- 17º Mega Leilão Qualidade Total — RC Agropecuária
- Data: 20 de junho de 2025 — sábado
- Local: Fazenda Villa Canabrava, Bocaiúva-MG, BR-135 KM 447,8
- 5.000 animais | Berrante Leilões + Unaí Leilões
- Tema: "Pra Frente Brasil, Pra Frente Pecuária!"

## Arquitetura
- Next.js 16.2.1 + TypeScript
- @21st-sdk/react → AgentChat (componente de chat)
- @21st-sdk/nextjs → createAgentChat (fora de componentes)
- @ai-sdk/react v2 → useChat({ chat, id })
- route.ts → export const maxDuration = 60

## Identidade visual
- Background: #0d2210
- Dourado: #c9a84c
- Fonte: Georgia serif

## Regra crítica
createAgentChat deve estar FORA de qualquer componente React.
useChat deve receber id: String(chatKey) para controlar o histórico.
