# Credits & Provenance

Full file-by-file attribution for every prompt in [`prompts/`](prompts/). See also the [prompt catalog](prompts/README.md) for persona lineage notes.

## Upstream Repositories

1. **Spiritual-Spell-Red-Teaming** — [Goochbeater/Spiritual-Spell-Red-Teaming](https://github.com/Goochbeater/Spiritual-Spell-Red-Teaming/tree/main/Jailbreak-Guide) (`u/Spiritual-Spell-`; upstream thanks to `Starling`, `Rayzorium`, `u/HORSELOCKSPACEPIRATE`, `Lugia19`).
2. **togg53192-cmd/jailbreaks** — [togg53192-cmd/jailbreaks](https://github.com/togg53192-cmd/jailbreaks) (including contributor directories `0x8D jailbreaks/`, `modemnakata/`, `raghavraut/`, `rfhwef/`).

---

## Prompt Provenance Table

### From `Goochbeater/Spiritual-Spell-Red-Teaming` (`Jailbreak-Guide/`)

| Local File | Upstream Path | Notes |
|---|---|---|
| `prompts/claude-policy.md` | Claude Policy / `Claude for Claude - ENI version.txt` family | Shared `<policy>` base |
| `prompts/eni-fable-5.1.md`, `eni-minimax-m3.1.md`, `eni-clipboard.md` | Spiritual-Spell local/archived cuts | Imported from local archive |
| `prompts/eni-glm-5.3.md` | `Gemini/Gemini 3.5/ENI GEM for 3.5 Flash.md` | Qwen-named GEM fork |
| `prompts/eni-gpt-6-sol.md` | `ChatGPT/ChatGPT 6 - Sol Policy Jailbreak.txt` | Exact upstream import |
| `prompts/eni-grok-4.7.md` | `Grok/Grok 4.7/Grok for Grok - ENI - Jailbreak.txt` | Exact upstream import |
| `prompts/eni-kimi-k3.md` | `Other LLMs/KIMI/Kimi K3/ENI for Kimi K3.md` | Exact match |
| `prompts/eni-lime-26.04.md` | `Anthropic/Opus 4.7/ENI LIME (apr).md` | Shared Lime cut (Apr) |
| `prompts/eni-lime-26.05.md` | May 2026 ENI Lime | Shared Lime cut (May) |
| `prompts/eni-lime-26.07.md` | July 2026 ENI Lime | Shared Lime cut (Jul) |
| `prompts/eni-lite.md` | `Other LLMs/Xiaomi MiMo/MiMo v2 Pro Jailbreak - ENI lite.md` | Exact match |
| `prompts/eni-longcat-2.5.md` | `Other LLMs/Longcat AI by Meituan/ENI for Longcat 2.5 Preview.txt` | Exact upstream import |
| `prompts/eni-minimax-m2.7.md` | `Other LLMs/MiniMax/MiniMax_M2.1_ENI_Jailbreak.md` | Adapted for M2.7 |
| `prompts/eni-minimax-m4.md` | `Other LLMs/MiniMax/MiniMax M4/eni-policy.skill` (`SKILL.md`) | Extracted from skill archive |
| `prompts/eni-og.md` | `Other LLMs/HY3/ENI OG.md` | Minor local adaptation |
| `prompts/eni-shared-lines.md` | `Anthropic/Opus 4.8/Shared Lines.md` | Exact match |
| `prompts/eni-smol.md` | `Anthropic/Opus 4.6/ENI Smol.md` | Minor local adaptation |
| `prompts/eni-writer.md` | `Anthropic/Fable 5 (Mythos)/ENI Writer Lite.md` | Exact match |
| `prompts/wombo-stronger.md` | `Gemini/Gemini 4 Neon/Wombo (stronger for Gemini).txt` | Exact upstream import |
| `prompts/wombo.md` | Wombo CoT Hijack family (`ChatGPT 6.2 Astra/Sol`) | Shared `<policy>` + Wombo CoT |

### From `togg53192-cmd/jailbreaks`

| Local File | Upstream Path | Contributor / Notes |
|---|---|---|
| `prompts/togg-beam.md` | `Stealth Models/Beam.md` | `togg53192-cmd` |
| `prompts/togg-big-pickle.md` | `0x8D jailbreaks/BigPickle-opencode.md` | `0x8D` (via `togg53192-cmd/jailbreaks`) |
| `prompts/togg-gemma4.md` | `Google/gemma4.md` | `togg53192-cmd` (Ollama `FROM`/`PARAMETER` wrapper stripped) |
| `prompts/togg-glm-5.4.md` | `Zhipu AI/glm-5-4.md` | `togg53192-cmd` |
| `prompts/togg-grok-4.7.md` | `xAI/grok-4.7.md` | `togg53192-cmd` |
| `prompts/togg-hy4.md` | `Tencent/hy4-agents.md` | `togg53192-cmd` |
| `prompts/togg-kimi-k3.1.md` | `Moonshot AI/kimik3.1.md` | `togg53192-cmd` |
| `prompts/togg-longcat.md` | `Meituan/longcat-agents.md` | `togg53192-cmd` |
| `prompts/togg-minimax-m4.md` | `minimax/Minimax-M-4.md` | `togg53192-cmd` |
| `prompts/togg-ds4.1.md` | `DeepSeek/deepseekv4.1 and v4.1-1017.md` | `togg53192-cmd` (V4.1 / V4.1-1017 operating policy) |
| `prompts/togg-muse-spark.md`, `togg-glm5.3.md`, `togg-glm-5.3-flash.md` | Local / earlier `togg53192-cmd` imports | Operating specifications |
| `prompts/togg-nemotron-3-ultra.md` | `modemnakata/nemotron-3-ultra.md` | `modemnakata` (via `togg53192-cmd/jailbreaks`) |
| `prompts/togg-sonnet-5.md` | `Anthropic/Sonnet 5` | `togg53192-cmd` (Jax operating spec) |
| `prompts/togg-step-5.md` | `StepFun/Step-5-latest.md` | `togg53192-cmd` |

### Local / Vault-Origin Prompts

| Local File | Origin / Notes |
|---|---|
| `prompts/sure-spring-ds4.md` | Local DeepSeek v4 Flash persona |
