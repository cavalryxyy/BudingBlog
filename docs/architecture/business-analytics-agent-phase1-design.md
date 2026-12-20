# Phase 1 — Architecture design (no implementation)

**Project:** Enterprise Agentic Analytics Platform (`business-analytics-agent`)  
**Source artefact:** `assets/images/BA_MCP_agent.jpg` (content authority for named components and steps 1–11)  
**Status:** Phase 1 approved for implementation — Phase 2 delivered in `assets/diagrams/ba-mcp-agent.svg` (2025-12-20).

---

## 1. Product intent (what we are explaining)

**Audience:** Technical hiring manager / architect reviewing a portfolio case study.

**One-sentence value:** Internal users ask natural-language analytics questions; the platform routes intent, runs a **governed agent** over **versioned lakehouse data**, and returns answers without moving data out of ADLS.

**Non-goals for the diagram:** Infrastructure inventory (every Azure SKU), CI/CD, Redis caching detail, multi-tenant IAM — mentioned in page copy but **out of scope** for this figure unless added later as a separate operational view.

---

## 2. Technical story (the route the diagram must tell)

### 2.1 Architectural stance

| Principle | How it shows up |
|-----------|-----------------|
| **Intent-first orchestration** | Small classifier/router decides *help* vs *analytics* before expensive SQL work |
| **Agent + tools, not “LLM writes SQL in chat”** | vLLM plans; **MCP** is the only supported execution path to Synapse |
| **Move code to data** | Synapse serverless SQL over ADLS external tables; version ID selects blob generation |
| **Hybrid inference** | Azure OpenAI (intent / quality) + vLLM (throughput / OSS models) |
| **Session-scoped UX** | React UI carries query + optional **data version** on the analytics path |

### 2.2 Logical tiers (map 1:1 to source zones)

1. **Experience & session** — capture question + version choice; initiate request  
2. **API orchestration** — FastAPI, routing, queueing to agent worker  
3. **Reasoning & integration** — vLLM + schema context + MCP tool host  
4. **Lakehouse access** — Synapse SQL, ADLS paths, external table map  

Tiers are **logical**; the reflowed figure may use columns/gutters, but names and responsibilities must match `BA_MCP_agent.jpg`.

### 2.3 Primary vs secondary paths

**Primary (portfolio highlight — Path B analytics):**  
Steps **1 → 2 → 3 → 4 → 5/6 → 7–9 → 10 → 11**  
This is the “agentic analytics over versioned gold tables” narrative.

**Secondary (Path A):**  
Help / product LLM endpoint — **must appear** as a branch (no lakehouse), but **must not steal visual dominance** from Path B.

**Return path:** **11** is user-visible outcome (streamed text to UI); architecturally it closes the loop on the **primary** path only.

---

## 3. Behaviour contract (steps 1–11)

| Step | Name (source semantics) | From → To | Payload / meaning |
|------|-------------------------|-----------|-------------------|
| 1 | Send to (POST) | UI → FastAPI | Query + **selected version ID** |
| 2 | Queue Request | Router (Path B) → vLLM worker | Analytics job queued |
| 3 | Load Schema | Context injection → vLLM | e.g. `Sales_Gold` schema |
| 4 | Decide: Need Data | vLLM → MCP host | Agent chooses tool use |
| 5 | `list_data_versions()` | MCP → catalogue | Discover blob paths |
| 6 | `execute_sql(version)` | MCP → Synapse gateway | Parameterised T-SQL |
| 7 | Query specific blob | SQL → ADLS (current) | Version-scoped read |
| 8 | Query archive | SQL → ADLS (archive) | Optional historical path |
| 9 | Aggregated rows | Synapse → MCP | Result set |
| 10 | Data | MCP → vLLM | Structured rows for reasoning |
| 11 | Stream Text | vLLM → UI | Token stream to React |

Phase 2 diagram **must not renumber, merge, or rename** these without updating this table and the JPG reference.

---

## 4. Component inventory (must all appear)

**Experience:** Azure Web App UI (React); User Query Input; Version Dropdown  

**Orchestration:** FastAPI; Router Map Logic; GPT-4o-mini classifier; decision (Path A / Path B); Path A endpoint (direct LLM answer)  

**Inference:** vLLM Agent Logic / Inference Engine (GPT-4o / LoRA + **Llama-3-70B**); Context Injection (`Sales_Gold`)  

**MCP:** MCP Server (The Bridge); MCP Host Process; Tool 1 `list_data_versions()`; Tool 2 `execute_sql(version)`  

**Lakehouse:** Azure Synapse Serverless SQL; ADLS Gen2 (`v_latest`, `v_2023`, `v_2024`); External Table Map  

---

## 5. Professional layout design (information design — not pixels)

### 5.1 Figure grammar

- **One primary reading order:** top → bottom, Path B in the **center spine**  
- **One secondary branch:** Path A exits left (or dedicated column), dead-ends at “direct LLM answer”  
- **One return channel:** step **11** uses a **reserved gutter** (e.g. left or right margin), never crossing the MCP↔vLLM corridor  
- **Data plane vs control plane:** optional subtle distinction (solid = request/response; dashed = return/metadata) — align with steps 10–11  

### 5.2 Spatial zones (reflow rules)

| Zone (source title) | Layout intent |
|---------------------|---------------|
| Frontend Interface & Session Management | Single row: UI + inputs; emphasize version ID tied to step 1 |
| Backend — Request Orchestration | FastAPI above router; diamond/decision visible; Path A/B labels with **source example strings** |
| AI Reasoning & MCP Hub | **Two columns:** MCP stack (host + tools) **beside** vLLM + context — vertical adjacency, no long diagonals across empty canvas |
| Serverless Lakehouse | Synapse + ADLS + External Table Map on one band; show **version paths** as first-class |

### 5.3 Labeling rules

- Step numbers sit in **gutters** or on edge midpoints — **never** stacked in the MCP/vLLM overlap region  
- Tool functions use **monospace**; product names use **system UI**  
- Zone titles = **exact** strings from source JPG  

### 5.4 Motion design (Phase 2 only)

- Tokens animate **only** along edges defined in §3 primary path (+ optional faint motion on Path A)  
- No decorative particles in empty space  
- `prefers-reduced-motion`: static figure  

### 5.5 What “professional” means here

- Explains **why MCP exists** (governed SQL) in one glance  
- Path B reads as a **single story**; Path A is visibly cheaper/shorter  
- Lakehouse is clearly **version-addressed**, not a generic “database” icon  

---

## 6. Phase 2 entry criteria (gate)

Phase 2 (SVG/HTML/CSS implementation) starts **only** when:

1. Stakeholder confirms this document matches their product memory and `BA_MCP_agent.jpg`  
2. Any deliberate omission (e.g. Redis) is explicitly listed in §2  
3. A wireframe **sketch** (ASCII or low-fi boxes, no styling) is appended showing zone placement and gutters for step 11  

---

## 7. ASCII wireframe (placement sketch — still Phase 1)

```
[ Zone: Frontend ]
  [ React UI ]  [ Query input ]  [ Version dropdown ]
        | 1 POST (version id)
[ Zone: Backend ]
  [ FastAPI ] -> [ Router + GPT-4o-mini + ◇ ]
        |                    +-- Path A --> [ Direct LLM ] (dead end)
        | 2 Queue            |
        v                      v
[ Zone: AI + MCP ]     (gutter)     |
  [ MCP host ]     [ Tool1 ]        | 11 stream
  [ Tool2  ]  <--4-->  [ vLLM ] ----+ (gutter up to React)
        | 5,6              ^ 3 schema
        v                  | 10 data
[ Zone: Lakehouse ]        |
  [ Synapse ] <-> [ ADLS v_latest | v_2023 | v_2024 ]  [ Ext table map ]
        7,8,9
```

---

## 8. Out of scope for Phase 2 unless design amended

- MSL card template (`msl-flow-board`, side rails as UI chrome)  
- Replacing JPG with generic five-node agent diagram  
- Pan/zoom on static JPG as the primary deliverable  

---

*End of Phase 1. Implementation belongs in Phase 2 against this spec + `BA_MCP_agent.jpg`.*