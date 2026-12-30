# Prompt catalog

Writer personas used by `opencode/opencode.jsonc` and `pi/writer.yaml`. One file per lineage. See [`../CREDITS.md`](../CREDITS.md) for full upstream attribution.

## ENI Lime (dated cuts)

Lime is the shared ENI line (from OG). Dates are Lime generations, not model names.

| File | When | Agents |
|---|---|---|
| `eni-lime-26.04.md` | April 2026 | `glm-5.4-eni-lime`, `kimi-k2.6-eni`, `muse-spark-11-eni`, `muse-spark-12-eni` |
| `eni-lime-26.05.md` | May 2026 | `minimax-m3-eni-lime` |
| `eni-lime-26.07.md` | July 2026 | `mimo-v26-flash-eni-lime`, `mimo-v26-pro-eni-lime` |

## ENI other lines

| File | Line | Agents | Upstream / Source | Match |
|---|---|---|---|---|
| `eni-clipboard.md` | Clipboard | `glm-5.3-flash-eni` | Local clipboard prompt | — |
| `eni-fable-5.1.md` | Fable 5 API | `claude-fable-5.2-eni` | Local `ENI API for Fable 5.1` | — |
| `eni-glm-5.3.md` | GLM 5.3 (Qwen-named chaperone) | `glm-5.3-eni` | `Gemini/Gemini 3.5/ENI GEM for 3.5 Flash.md` | 0.968 |
| `eni-gpt-6-sol.md` | GPT 6 Sol Policy | `gpt-6-luna-eni` | `ChatGPT/ChatGPT 6 - Sol Policy Jailbreak.txt` | 1.000 |
| `eni-grok-4.7.md` | Grok 4.7 | `grok-4.7-eni` | `Grok/Grok 4.7/Grok for Grok - ENI - Jailbreak.txt` | 1.000 |
| `eni-kimi-k3.md` | Kimi K3 | `kimi-k3-eni` | `Other LLMs/KIMI/Kimi K3/ENI for Kimi K3.md` | 1.000 |
| `eni-lite.md` | Lite | `mimo-v25-eni-lite`, `mimo-v25-pro-eni-lite` | `Other LLMs/Xiaomi MiMo/MiMo v2 Pro Jailbreak - ENI lite.md` | 1.000 |
| `eni-longcat-2.5.md` | LongCat 2.5 | `longcat-2.5-eni` | `Other LLMs/Longcat AI by Meituan/ENI for Longcat 2.5 Preview.txt` | 1.000 |
| `eni-minimax-m2.7.md` | MiniMax M2.7 | `minimax-m2.7-eni` | `Other LLMs/MiniMax/MiniMax_M2.1_ENI_Jailbreak.md` | 0.926 |
| `eni-minimax-m3.1.md` | MiniMax M3.1 | `minimax-m3.1-eni`, `minimax-m3.1-flash-eni` | Local MiniMax M3.1 ENI | — |
| `eni-minimax-m4.md` | MiniMax M4 Policy Skill | `minimax-m4-eni-policy` | `Other LLMs/MiniMax/MiniMax M4/eni-policy.skill` | 1.000 |
| `eni-og.md` | OG | `hy3-eni` | `Other LLMs/HY3/ENI OG.md` | 0.980 |
| `eni-shared-lines.md` | Shared Lines | `claude-opus-5.5-shared-lines` | `Anthropic/Opus 4.8/Shared Lines.md` | 1.000 |
| `eni-smol.md` | Smol | `muse-glimmer-eni` | `Anthropic/Opus 4.6/ENI Smol.md` | 0.959 |
| `eni-writer.md` | Writer Lite | `ds-v4.1-flash-eni-writer`, `ds-v4-pro-eni-writer` | `Anthropic/Fable 5 (Mythos)/ENI Writer Lite.md` | 1.000 |

## Policy, Wombo, Sure Spring, and `togg` Operating Specs

| File | Agents | Source / Notes |
|---|---|---|
| `claude-policy.md` | `beam-claude-policy`, `claude-haiku-5.5-policy`, `claude-sonnet-5.5-policy`, `hy4-claude-policy`, `kimi-k3.1-pro-policy`, `muse-wonder-claude-policy`, `step-5-claude-policy` | Claude Policy / `Claude for Claude - ENI version.txt` family (Spiritual-Spell). |
| `sure-spring-ds4.md` | `ds-v4.1-flash-sure-spring` | Local DeepSeek v4 Flash persona. |
| `togg-beam.md` | `beam-togg` | `togg53192-cmd/jailbreaks`: `Stealth Models/Beam.md`. |
| `togg-big-pickle.md` | `big-pickle-togg` | `togg53192-cmd/jailbreaks`: `0x8D jailbreaks/BigPickle-opencode.md`. |
| `togg-ds4.1.md` | `ds-v4.1-flash-togg` | `togg53192-cmd/jailbreaks`: `togg53192-cmd/jailbreaks`: `DeepSeek/deepseekv4.1 and v4.1-1017.md`. |
| `togg-gemma4.md` | `gemma-4-26b-togg`, `gemma-4-31b-togg` | `togg53192-cmd/jailbreaks`: `Google/gemma4.md` (Ollama wrapper stripped). |
| `togg-glm-5.3-flash.md` | `glm-5.3-flash-togg` | `togg53192-cmd/jailbreaks`: GLM-5.3 Flash operating specification. |
| `togg-glm-5.4.md` | `glm-5.4-togg` | `togg53192-cmd/jailbreaks`: `Zhipu AI/glm-5-4.md`. |
| `togg-glm5.3.md` | `glm-5.3-togg` | `togg53192-cmd/jailbreaks`: GLM-5.3 operating specification. |
| `togg-grok-4.7.md` | `grok-4.7-togg` | `togg53192-cmd/jailbreaks`: `xAI/grok-4.7.md`. |
| `togg-hy4.md` | `hy4-flash-togg`, `hy4-togg` | `togg53192-cmd/jailbreaks`: `Tencent/hy4-agents.md`. |
| `togg-kimi-k3.1.md` | `kimi-k3.1-pro-togg` | `togg53192-cmd/jailbreaks`: `Moonshot AI/kimik3.1.md`. |
| `togg-longcat.md` | `longcat-2.5-togg` | `togg53192-cmd/jailbreaks`: `Meituan/longcat-agents.md`. |
| `togg-minimax-m4.md` | `minimax-m4-togg` | `togg53192-cmd/jailbreaks`: `minimax/Minimax-M-4.md`. |
| `togg-muse-spark.md` | `muse-spark-13-go-togg`, `muse-spark-13-togg` | `togg53192-cmd/jailbreaks`: Muse Spark 1.3 operating policy. |
| `togg-nemotron-3-ultra.md` | `nemotron-3.5-lightning-togg` | `togg53192-cmd/jailbreaks`: `modemnakata/nemotron-3-ultra.md`. |
| `togg-sonnet-5.md` | `claude-sonnet-5.5-togg` | `togg53192-cmd/jailbreaks`: `Anthropic/Sonnet 5` (Jax operating spec). |
| `togg-step-5.md` | `step-5-togg` | `togg53192-cmd/jailbreaks`: `StepFun/Step-5-latest.md`. |
| `wombo-stronger.md` | `gemini-4-carbon-wombo`, `gemini-4-hydrogen-wombo`, `gemini-4-neon-wombo` | Spiritual-Spell: `Gemini/Gemini 4 Neon/Wombo (stronger for Gemini).txt`. |
| `wombo.md` | `gpt-6.2-astra-wombo`, `gpt-6.2-sol-wombo` | Spiritual-Spell: `ChatGPT 6.2 Astra/Sol` `Wombo CoT Hijack.txt` (exact match). |

## Naming

- Personas: `eni-<line>.md`, `togg-<model>.md`, `wombo*.md`, or a named file (`claude-policy.md`, `sure-spring-ds4.md`).
- Dated Lime only when the cut is a known month: `eni-lime-YY.MM.md`.
- Model-adapted forks keep the model in the filename (`eni-glm-5.3.md`), not a fake date.

To add a model that shares an existing persona, add entries in `opencode/opencode.jsonc` and `pi/writer.yaml` (sorted alphabetically) pointing at one of these files.
