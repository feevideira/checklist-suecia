import { useState, useEffect, useCallback } from "react";
import { saveChecklist, onChecklistChange } from "./firebase.js";

/* ------------------------------------------------------------------ */
/*  DATA                                                               */
/* ------------------------------------------------------------------ */
const phases = [
  {
    id: 1,
    label: "Fase 1",
    period: "Agora → Ago 2026",
    title: "Documentação & Preparação no Brasil",
    color: "#2D6A4F",
    accent: "#52B788",
    steps: [
      {
        id: "1a",
        owner: "ambos",
        urgent: true,
        title: "Reunir provas de coabitação",
        desc: "Contrato de aluguel conjunto, comprovantes de residência no mesmo endereço, extratos bancários com mesmo endereço. Quanto mais documentos e mais antigos, melhor.",
      },
      {
        id: "1b",
        owner: "ambos",
        urgent: false,
        title: "Montar dossiê do relacionamento",
        desc: "Fotos ao longo dos 6 anos, registros de viagens juntos (passaportes com carimbos), mensagens, redes sociais, declarações de amigos/família atestando o relacionamento.",
      },
      {
        id: "1c",
        owner: "ela",
        urgent: true,
        title: "Confirmar passaporte italiano válido",
        desc: "Verificar validade do passaporte italiano. Deve estar válido por pelo menos 2 anos além da data de mudança. Renovar se necessário — processo pode levar meses.",
      },
      {
        id: "1d",
        owner: "você",
        urgent: true,
        title: "Confirmar passaporte brasileiro válido",
        desc: "Verificar validade. Deve estar válido por pelo menos 2 anos além da data prevista de mudança.",
      },
      {
        id: "1e",
        owner: "ela",
        urgent: false,
        title: "Aplicar para o MSc na universidade sueca",
        desc: "Confirmar admissão com início em agosto/setembro 2027. A carta de admissão é documento-chave para o processo dela (direito de residência como estudante EU).",
      },
      {
        id: "1f",
        owner: "você",
        urgent: false,
        title: "Obter antecedentes criminais",
        desc: "Certidão de antecedentes criminais federal e estadual. Alguns países exigem apostila de Haia. Verificar validade — geralmente 3 a 6 meses.",
      },
      {
        id: "1g",
        owner: "você",
        urgent: false,
        title: "Preparar comprovantes de renda",
        desc: "Extratos bancários dos últimos 3-6 meses, holerites ou declaração de IR, comprovando capacidade financeira de sustentar o casal na Suécia.",
      },
    ],
  },
  {
    id: 2,
    label: "Fase 2",
    period: "Jan → Mar 2027",
    title: "Aplicação do Cartão de Residência",
    color: "#1B4965",
    accent: "#5FA8D3",
    steps: [
      {
        id: "2a",
        owner: "você",
        urgent: true,
        title: "Aplicar online via Migrationsverket",
        desc: "Acessar migrationsverket.se e aplicar como \"Family member of EU/EEA citizen\". O processo inicia online. Você precisará criar conta e preencher o formulário de residência.",
        link: "https://www.migrationsverket.se/en/you-want-to-apply/citizens-of-the-eu-eea-or-nordic-countries/family-of-eu-eea-citizens.html",
      },
      {
        id: "2b",
        owner: "você",
        urgent: true,
        title: "Reunir documentação completa para envio",
        desc: "Passaporte (cópias certificadas), passaporte dela (cópias certificadas), carta de admissão da universidade, provas de coabitação, comprovante de renda, antecedentes criminais com apostila.",
      },
      {
        id: "2c",
        owner: "você",
        urgent: false,
        title: "Tradução juramentada dos documentos",
        desc: "Documentos em português precisam ser traduzidos para inglês ou sueco por tradutor juramentado. Inclui: comprovantes de endereço, certidões, extratos bancários.",
      },
      {
        id: "2d",
        owner: "você",
        urgent: false,
        title: "Comparecer à Embaixada Sueca",
        desc: "Após submissão online, pode ser necessário comparecer presencialmente para entrega de documentos ou biometria. Taxa: isenta para familiares de cidadãos EU.",
      },
      {
        id: "2e",
        owner: "ela",
        urgent: false,
        title: "Registrar direito de residência",
        desc: "Ela como cidadã italiana deve formalizar seu direito de residência na Suécia (como estudante). O pedido de cartão de residência dele fica vinculado ao status dela.",
      },
    ],
  },
  {
    id: 3,
    label: "Fase 3",
    period: "Enquanto aguarda decisão",
    title: "Preparação para o Mercado de Trabalho",
    color: "#7B2D8B",
    accent: "#C77DFF",
    steps: [
      {
        id: "3a",
        owner: "você",
        urgent: false,
        title: "Adaptar currículo ao formato europeu",
        desc: "CVs suecos são concisos (1 página), sem foto, sem idade. Focar em resultados quantificados. LinkedIn sueco é muito usado — atualizar perfil em inglês.",
      },
      {
        id: "3b",
        owner: "você",
        urgent: false,
        title: "Pesquisar empresas-alvo",
        desc: "Mapear empresas de marketing, tech e produto. Hubs principais: Stockholm (tech/startups), Gothenburg (indústria), Malmö (criativo/design).",
      },
      {
        id: "3c",
        owner: "você",
        urgent: false,
        title: "Construir rede de contatos no LinkedIn",
        desc: "Conectar com brasileiros na Suécia, profissionais suecos, e recrutadores. Grupos como 'Brasileiros na Suécia' podem ajudar muito.",
      },
      {
        id: "3d",
        owner: "você",
        urgent: false,
        title: "Aplicar para vagas com protocolo em mãos",
        desc: "Com o protocolo de aplicação do cartão de residência, muitos empregadores aceitam iniciar o processo de contratação.",
      },
      {
        id: "3e",
        owner: "você",
        urgent: false,
        title: "Estudar sueco básico",
        desc: "Apps como Duolingo e Babbel têm sueco. Mesmo nível A1 demonstra comprometimento. Cursos SFI são gratuitos após chegar na Suécia.",
      },
    ],
  },
  {
    id: 4,
    label: "Fase 4",
    period: "Jun → Ago 2027",
    title: "Mudança e Chegada na Suécia",
    color: "#9B2335",
    accent: "#FF6B6B",
    steps: [
      {
        id: "4a",
        owner: "ambos",
        urgent: true,
        title: "Garantir acomodação antes de chegar",
        desc: "Mercado imobiliário sueco é muito competitivo. Começar a busca com 6+ meses de antecedência via Blocket.se, Hemnet, ou student housing.",
      },
      {
        id: "4b",
        owner: "ela",
        urgent: true,
        title: "Registrar-se no Skatteverket",
        desc: "Agência Tributária Sueca — registrar para obter o personnummer (número de identidade sueco). Essencial para conta bancária, aluguel e serviços.",
      },
      {
        id: "4c",
        owner: "você",
        urgent: true,
        title: "Retirar cartão de residência físico",
        desc: "Se aprovado antes de agosto, retirar na embaixada. Se ainda em processamento, entrar na Suécia com comprovante e retirar lá.",
      },
      {
        id: "4d",
        owner: "você",
        urgent: false,
        title: "Abrir conta bancária sueca",
        desc: "Com personnummer: SEB, Handelsbanken ou Swedbank. Sem personnummer: Revolut ou Wise para os primeiros meses.",
      },
      {
        id: "4e",
        owner: "você",
        urgent: false,
        title: "Registrar-se no Försäkringskassan",
        desc: "Sistema de previdência social sueco para acessar saúde pública e outros benefícios após registro no Skatteverket.",
      },
    ],
  },
];

const ownerMeta = {
  você: { bg: "#1B4965", text: "#fff", label: "Fernando" },
  ela: { bg: "#2D6A4F", text: "#fff", label: "Ela" },
  ambos: { bg: "#7B2D8B", text: "#fff", label: "Ambos" },
};

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                          */
/* ------------------------------------------------------------------ */
export default function App() {
  const [checked, setChecked] = useState({});
  const [expanded, setExpanded] = useState({});
  const [synced, setSynced] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);

  // Subscribe to Firebase on mount
  useEffect(() => {
    const unsub = onChecklistChange((data) => {
      setChecked(data);
      setSynced(true);
      setLastUpdate(new Date());
    });
    return unsub;
  }, []);

  const toggle = useCallback(
    (id) => {
      const next = { ...checked, [id]: !checked[id] };
      // Remove falsy keys to keep DB clean
      if (!next[id]) delete next[id];
      setChecked(next);
      saveChecklist(next);
      setLastUpdate(new Date());
    },
    [checked]
  );

  const toggleExpand = (id) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  const totalSteps = phases.flatMap((p) => p.steps).length;
  const doneSteps = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((doneSteps / totalSteps) * 100);

  return (
    <div
      style={{
        fontFamily: "'Georgia', 'Times New Roman', serif",
        background:
          "linear-gradient(135deg, #0a0a0f 0%, #111827 50%, #0a0a0f 100%)",
        minHeight: "100vh",
        padding: "32px 16px 64px",
        color: "#e8e0d5",
      }}
    >
      {/* ── Header ── */}
      <div style={{ maxWidth: 720, margin: "0 auto 36px" }}>
        <div
          style={{
            fontSize: 11,
            letterSpacing: "0.25em",
            textTransform: "uppercase",
            color: "#5FA8D3",
            marginBottom: 8,
            fontFamily: "monospace",
          }}
        >
          🇸🇪 Roteiro de Migração — Suécia
        </div>
        <h1
          style={{
            fontSize: "clamp(24px, 5vw, 38px)",
            fontWeight: 700,
            margin: "0 0 6px",
            lineHeight: 1.15,
            color: "#f0ebe4",
          }}
        >
          Do Brasil para a Suécia
        </h1>
        <p
          style={{
            color: "#8a9ab5",
            fontSize: 14,
            margin: "0 0 6px",
            fontFamily: "sans-serif",
          }}
        >
          Familiar de cidadã da UE (Diretiva 2004/38) · Meta: Agosto 2027
        </p>

        {/* Sync indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            marginBottom: 24,
          }}
        >
          <div
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: synced ? "#52B788" : "#FF6B6B",
              boxShadow: synced
                ? "0 0 6px #52B78866"
                : "0 0 6px #FF6B6B66",
            }}
          />
          <span
            style={{
              fontSize: 11,
              color: "#5a6a85",
              fontFamily: "monospace",
            }}
          >
            {synced
              ? `Sincronizado${lastUpdate ? " · " + lastUpdate.toLocaleTimeString("pt-BR") : ""}`
              : "Conectando…"}
          </span>
        </div>

        {/* ── Progress bar ── */}
        <div
          style={{
            background: "#1e2535",
            borderRadius: 8,
            padding: "14px 18px",
            border: "1px solid #2a3548",
            display: "flex",
            alignItems: "center",
            gap: 16,
          }}
        >
          <div style={{ flex: 1 }}>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 6,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: "#8a9ab5",
                  fontFamily: "monospace",
                }}
              >
                Progresso
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: "#5FA8D3",
                  fontFamily: "monospace",
                }}
              >
                {doneSteps}/{totalSteps} etapas
              </span>
            </div>
            <div
              style={{
                background: "#2a3548",
                borderRadius: 4,
                height: 6,
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${pct}%`,
                  background: "linear-gradient(90deg, #2D6A4F, #5FA8D3)",
                  borderRadius: 4,
                  transition: "width 0.4s ease",
                }}
              />
            </div>
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: pct > 0 ? "#52B788" : "#4a5568",
              fontFamily: "monospace",
              minWidth: 48,
              textAlign: "right",
            }}
          >
            {pct}%
          </div>
        </div>

        {/* Legend */}
        <div
          style={{
            display: "flex",
            gap: 12,
            marginTop: 14,
            flexWrap: "wrap",
          }}
        >
          {Object.entries(ownerMeta).map(([key, val]) => (
            <div
              key={key}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: 2,
                  background: val.bg,
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  color: "#8a9ab5",
                  fontFamily: "sans-serif",
                }}
              >
                {val.label}
              </span>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div
              style={{
                width: 10,
                height: 10,
                borderRadius: 2,
                background: "transparent",
                border: "1px solid #FF6B6B",
              }}
            />
            <span
              style={{
                fontSize: 12,
                color: "#8a9ab5",
                fontFamily: "sans-serif",
              }}
            >
              Urgente
            </span>
          </div>
        </div>
      </div>

      {/* ── Phases ── */}
      <div
        style={{
          maxWidth: 720,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 28,
        }}
      >
        {phases.map((phase) => {
          const phaseDone = phase.steps.filter((s) => checked[s.id]).length;
          return (
            <div
              key={phase.id}
              style={{
                border: `1px solid ${phase.accent}30`,
                borderRadius: 12,
                overflow: "hidden",
                background: "#111827",
              }}
            >
              {/* Phase header */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${phase.color}cc, ${phase.color}88)`,
                  padding: "14px 20px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderBottom: `1px solid ${phase.accent}30`,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: phase.accent,
                      fontFamily: "monospace",
                      marginBottom: 2,
                    }}
                  >
                    {phase.label} · {phase.period}
                  </div>
                  <div
                    style={{ fontSize: 16, fontWeight: 700, color: "#f0ebe4" }}
                  >
                    {phase.title}
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color:
                      phaseDone === phase.steps.length
                        ? phase.accent
                        : "#4a5568",
                    fontFamily: "monospace",
                    fontWeight: 700,
                  }}
                >
                  {phaseDone}/{phase.steps.length}
                </div>
              </div>

              {/* Steps */}
              <div style={{ padding: "8px 0" }}>
                {phase.steps.map((step, idx) => {
                  const isChecked = !!checked[step.id];
                  const isOpen = !!expanded[step.id];
                  const owner = ownerMeta[step.owner];

                  return (
                    <div
                      key={step.id}
                      style={{
                        borderBottom:
                          idx < phase.steps.length - 1
                            ? "1px solid #1e2535"
                            : "none",
                        opacity: isChecked ? 0.55 : 1,
                        transition: "opacity 0.2s",
                      }}
                    >
                      <div
                        onClick={() => toggleExpand(step.id)}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 12,
                          padding: "12px 20px",
                          cursor: "pointer",
                          userSelect: "none",
                        }}
                      >
                        {/* Checkbox */}
                        <div
                          onClick={(e) => {
                            e.stopPropagation();
                            toggle(step.id);
                          }}
                          style={{
                            width: 20,
                            height: 20,
                            borderRadius: 4,
                            border: `2px solid ${isChecked ? phase.accent : "#3a4555"}`,
                            background: isChecked ? phase.accent : "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            marginTop: 1,
                            cursor: "pointer",
                            transition: "all 0.15s",
                          }}
                        >
                          {isChecked && (
                            <svg width="11" height="9" viewBox="0 0 11 9">
                              <polyline
                                points="1,4.5 4,7.5 10,1"
                                fill="none"
                                stroke="#fff"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          )}
                        </div>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              flexWrap: "wrap",
                            }}
                          >
                            <span
                              style={{
                                fontSize: 14,
                                fontWeight: 600,
                                color: isChecked ? "#4a5568" : "#e8e0d5",
                                textDecoration: isChecked
                                  ? "line-through"
                                  : "none",
                                lineHeight: 1.3,
                              }}
                            >
                              {step.title}
                            </span>
                            <div
                              style={{
                                fontSize: 10,
                                padding: "2px 7px",
                                borderRadius: 4,
                                background: owner.bg,
                                color: owner.text,
                                fontFamily: "monospace",
                                letterSpacing: "0.05em",
                                flexShrink: 0,
                              }}
                            >
                              {owner.label}
                            </div>
                            {step.urgent && (
                              <div
                                style={{
                                  fontSize: 10,
                                  padding: "2px 7px",
                                  borderRadius: 4,
                                  border: "1px solid #FF6B6B55",
                                  color: "#FF6B6B",
                                  fontFamily: "monospace",
                                  flexShrink: 0,
                                }}
                              >
                                Urgente
                              </div>
                            )}
                          </div>
                        </div>

                        <div
                          style={{
                            color: "#3a4555",
                            fontSize: 12,
                            flexShrink: 0,
                            marginTop: 2,
                            transition: "transform 0.2s",
                            transform: isOpen ? "rotate(180deg)" : "none",
                          }}
                        >
                          ▾
                        </div>
                      </div>

                      {isOpen && (
                        <div
                          style={{
                            padding: "0 20px 14px 52px",
                            fontSize: 13,
                            color: "#8a9ab5",
                            lineHeight: 1.6,
                            fontFamily: "sans-serif",
                          }}
                        >
                          {step.desc}
                          {step.link && (
                            <div style={{ marginTop: 8 }}>
                              <a
                                href={step.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  color: phase.accent,
                                  fontSize: 12,
                                  fontFamily: "monospace",
                                  textDecoration: "none",
                                }}
                              >
                                → Acessar site oficial
                              </a>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Footer */}
        <div
          style={{
            background: "#1e2535",
            border: "1px solid #2a3548",
            borderRadius: 10,
            padding: "16px 20px",
            fontSize: 13,
            color: "#6b7a99",
            fontFamily: "sans-serif",
            lineHeight: 1.6,
          }}
        >
          <span style={{ color: "#5FA8D3", fontWeight: 600 }}>
            ⚠️ Nota importante:
          </span>{" "}
          Este checklist é baseado na Diretiva EU 2004/38/EC para familiares de
          cidadãos europeus. Leis de imigração mudam — sempre confirme os
          requisitos atuais no site oficial do{" "}
          <a
            href="https://www.migrationsverket.se"
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "#52B788" }}
          >
            Migrationsverket
          </a>
          .
        </div>
      </div>
    </div>
  );
}
