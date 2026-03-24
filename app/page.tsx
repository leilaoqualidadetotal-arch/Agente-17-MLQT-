"use client"
import { createAgentChat } from "@21st-sdk/nextjs"
import { AgentChat } from "@21st-sdk/react"
import { useChat } from "@ai-sdk/react"
import { useState } from "react"

// CRÍTICO: createAgentChat FORA de qualquer componente React
const agentChat = createAgentChat({ agent: "my-agent", tokenUrl: "/api/an-token" })

function ChatArea({ chatKey }: { chatKey: number }) {
  const { messages, sendMessage, status, stop, error } = useChat({
    chat: agentChat,
    id: String(chatKey),
  })

  function handleSend(textOrObj: any) {
    const text = typeof textOrObj === "string"
      ? textOrObj
      : textOrObj?.text ?? textOrObj?.content ?? JSON.stringify(textOrObj)
    sendMessage({ text })
  }

  const cleanMessages = messages.map((m: any) => {
    if (typeof m.content === "string") return m
    try {
      const p = JSON.parse(m.content)
      return { ...m, content: p.text ?? p.content ?? m.content }
    } catch { return m }
  })

  return (
    <div style={{ height: "100%", minHeight: "calc(100vh - 200px)" }}>
      <AgentChat
        messages={cleanMessages}
        onSend={handleSend}
        status={status}
        onStop={stop}
        error={error ?? undefined}
      />
    </div>
  )
}

export default function Page() {
  const [chatKey, setChatKey] = useState(0)

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0d2210",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      fontFamily: "Georgia, 'Times New Roman', serif",
    }}>

      {/* ── CABEÇALHO RC ── */}
      <div style={{
        width: "100%",
        background: "linear-gradient(180deg, #0a1a0a 0%, #0d2210 100%)",
        borderBottom: "1px solid rgba(201,168,76,0.25)",
        padding: "20px 80px 16px 24px",
        textAlign: "center",
        position: "relative",
      }}>
        <div style={{ width:"40px", height:"1px", background:"#c9a84c", margin:"0 auto 10px" }} />

        <div style={{
          fontSize: "10px", letterSpacing: "5px",
          textTransform: "uppercase", color: "#c9a84c",
          marginBottom: "4px", fontStyle: "italic",
        }}>
          RC Agropecuária
        </div>

        <div style={{
          fontSize: "9px", letterSpacing: "3px",
          textTransform: "uppercase", color: "rgba(201,168,76,0.5)",
          marginBottom: "6px",
        }}>
          Rodrigo Canabrava e Convidados
        </div>

        <h1 style={{
          fontSize: "clamp(20px,4vw,28px)", fontWeight: "400",
          color: "#ffffff", margin: "0 0 2px 0",
          letterSpacing: "4px", textTransform: "uppercase",
        }}>
          17º Mega Leilão
        </h1>

        <div style={{
          fontSize: "clamp(13px,2.5vw,17px)", color: "#c9a84c",
          letterSpacing: "6px", textTransform: "uppercase", marginBottom: "10px",
        }}>
          Qualidade Total
        </div>

        <div style={{
          width: "60px", height: "1px",
          background: "linear-gradient(90deg, transparent, #c9a84c, transparent)",
          margin: "0 auto 10px",
        }} />

        <div style={{
          display: "flex", justifyContent: "center",
          gap: "clamp(10px,3vw,28px)", flexWrap: "wrap", marginBottom: "6px",
        }}>
          {[
            ["📅", "20 Jun 2025 · Sábado"],
            ["📍", "Bocaiúva · MG"],
            ["🐂", "5.000 Animais"],
          ].map(([icon, label], i) => (
            <div key={i} style={{
              display: "flex", alignItems: "center", gap: "5px",
              fontSize: "11px", color: "rgba(255,255,255,0.6)",
            }}>
              <span>{icon}</span><span>{label}</span>
            </div>
          ))}
        </div>

        <div style={{
          fontSize: "10px", color: "rgba(201,168,76,0.55)",
          fontStyle: "italic", letterSpacing: "0.5px",
        }}>
          "Pra Frente Brasil, Pra Frente Pecuária!"
        </div>

        {/* Botão Nova Conversa */}
        <button
          onClick={() => setChatKey(k => k + 1)}
          title="Limpar conversa e começar de novo"
          style={{
            position: "absolute", top: "50%", right: "16px",
            transform: "translateY(-50%)",
            background: "rgba(201,168,76,0.1)",
            border: "1px solid rgba(201,168,76,0.3)",
            borderRadius: "6px", color: "#c9a84c",
            fontSize: "10px", letterSpacing: "1px",
            padding: "7px 11px", cursor: "pointer",
            textTransform: "uppercase", fontFamily: "Georgia, serif",
            lineHeight: "1.3",
          }}
        >
          ↺<br/>Nova<br/>conversa
        </button>
      </div>

      {/* ── CHAT ── */}
      <div style={{
        width: "100%", maxWidth: "700px", flex: 1,
        display: "flex", flexDirection: "column",
        minHeight: "calc(100vh - 210px)",
      }}>
        <ChatArea key={chatKey} chatKey={chatKey} />
      </div>

      {/* ── RODAPÉ ── */}
      <div style={{
        width: "100%", padding: "10px 24px",
        textAlign: "center",
        borderTop: "1px solid rgba(201,168,76,0.1)",
        background: "rgba(0,0,0,0.3)",
      }}>
        <div style={{
          fontSize: "9px", color: "rgba(255,255,255,0.2)",
          letterSpacing: "2px", textTransform: "uppercase",
        }}>
          RC Agropecuária · @rcagropecuaria · Berrante Leilões + Unaí Leilões · Bocaiúva · MG
        </div>
      </div>

    </div>
  )
}
