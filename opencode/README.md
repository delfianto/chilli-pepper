# OpenCode writer agents (v2)

Writer profiles used to live as one markdown file per model under `agents/`. That copied the same instruction body whenever two models shared a persona.

Native OpenCode v2 config is now in `opencode.jsonc`. Each agent is a JSON object. The instruction body is a separate file under `prompts/`, referenced with `{file:./prompts/...}`.

```
.opencode/
  opencode.jsonc      v2 agent map + provider variant overlays
  prompts/            shared / unique system prompts
  agents/             leave empty — markdown here is auto-discovered as extra agents
```

Edit a persona once in `prompts/`. Add or retarget a model in `opencode.jsonc` only.

Verified against `opencode2` `v0.0.0-next-17444` (`@opencode-ai/cli@next`).

## Why thinking levels silently failed

Thinking is not a free-form agent field. It is a **catalog variant** on the model.

| What people put in markdown | What v2 actually does |
|---|---|
| `variant: max` as its own frontmatter key | Dropped. `debug agents` shows `model` with no `variant`. |
| `model: provider/model#max` | Kept. Resolved agent includes `"variant": "max"`. |
| `model: { providerID, model, variant }` | Kept. Same result. |
| `request.body.thinking` / `temperature` on the agent | Schema accepts it. Current v2 session runner does **not** apply it. Configure thinking on the provider, model, or variant. |
| Root `"model": "provider/model#high"` | Variant on the global default is **not** retained. Put `#variant` on the agent or command, or pick it in the TUI (`/variants`, `ctrl+t`). |

An unknown variant ID fails model resolution instead of falling back. Names are **not** universal:

| Provider / model | Catalog variants (this machine, 2026-08-15) |
|---|---|
| `opencode-go/glm-5.3` | `low` `high` `max` (`reasoningEffort`) |
| `opencode-go/kimi-k3` | `max` only (overlay in `opencode.jsonc` defines `medium` `high`) |
| `opencode-go/kimi-k2.6` | *(none in catalog — overlay in `opencode.jsonc` defines `medium` `high` `max`)* |
| `opencode-go/minimax-m3` | `none` `thinking` (not `max`) |
| `opencode-go/space-bunny-free` | `low` `medium` `high` `xhigh` `max` (Space Bunny Alpha / MiniMax M3.1 stealth; overlay in `opencode.jsonc`) |
| `opencode-go/minimax-m2.7`, `mimo-v2.5*`, `mimo-v2.6-flash`, `mimo-v2.6-pro` | *(none)* |
| `opencode-go/hy3` | `none` `low` `high` (no `max`) |
| `openrouter/anthropic/claude-fable-5.2`, `claude-opus-5.5`, `claude-sonnet-5.5` | `low` `medium` `high` (`reasoning.effort`; overlay in `opencode.jsonc`) |
| `openrouter/openai/gpt-6.2-astra`, `gpt-6.2-sol` | `low` `medium` `high` (`reasoning.effort`; overlay in `opencode.jsonc`) |
| `google/gemini-4-carbon`, `gemini-4-hydrogen`, `gemini-4-neon` | `low` `medium` `high` (`thinkingConfig.thinkingLevel`; overlay in `opencode.jsonc`) |
| `openrouter/meta/muse-wonder` | `minimal` `low` `medium` `high` `xhigh` `max` (`reasoning.effort`; overlay in `opencode.jsonc`) |

Writer agents default to `#medium` when the model (or an overlay) exposes that level. Models with only `low`/`high`/`max` or a thinking toggle stay on `#high` or `#thinking`.

OpenRouter variants usually send `{ reasoning: { effort } }`. `opencode-go` usually sends `{ reasoningEffort }` or `{ thinking: { type, budgetTokens } }`. Copying `max` from one model onto another is why it "works on some models."

Check live IDs:

```bash
opencode models
opencode debug agents
```

## Prompt catalog

Every writer body lives under `prompts/` with a stable name. The map of persona → agents → upstream file is in [`prompts/INDEX.md`](prompts/INDEX.md) and [`CREDITS.md`](../CREDITS.md).

Dated Lime cuts (shared ENI line, from OG):

| File | Agents |
|---|---|
| `prompts/eni-lime-26.04.md` | `glm-5.4-eni-lime`, `kimi-k2.6-eni`, `muse-spark-11-eni`, `muse-spark-12-eni` |
| `prompts/eni-lime-26.05.md` | `minimax-m3-eni-lime` |
| `prompts/eni-lime-26.07.md` | `mimo-v26-flash-eni-lime`, `mimo-v26-pro-eni-lime` |

## v1

`opencode` 1.x still reads `.opencode/agents/*.md`. These writer agents use the v2 configuration format (`agents` + `system`). Run them with the `opencode` command from OpenCode 2. [OpenCode migration guide](https://opencode.ai/docs/migrate-v1/)
