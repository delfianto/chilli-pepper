# AGENTS.md

Entry point for coding and writing agents working in `chilli-pepper`.

## Purpose

`chilli-pepper` is a shared creative-writing configuration repository providing one canonical set of writer personas and system prompts for OpenCode and Pi:

- **OpenCode v2** (`opencode/`) — `opencode.jsonc` agent definitions and provider variant overlays
- **Pi / `pi-creative-writing`** (`pi/`) — `writer.yaml` presets, provider settings, and chapter templates
- **OpenCode Desktop** (`rune-plugin/chilli-writer/`) — optional Psychoscript JS plugin (`contract = "1.15"`) adding model-picker persona badges and a `/chilli` writer panel

Writing vaults use symlinks to share the prompt files from this repo.

## Directory Layout

```text
chilli-pepper/
├── prompts/                 # Shared system prompts and their README catalog
├── opencode/
│   ├── opencode.jsonc       # v2 agents map + provider safety/thinking overlays
│   ├── opencode-v2.schema.json
│   ├── prompts -> ../prompts
│   ├── skills/              # Shared OpenCode skills (e.g. persona-style/)
│   └── README.md            # OpenCode v2 thinking-variant notes
├── pi/
│   ├── writer.yaml          # Pi presets referencing .pi/prompts/<file>
│   ├── prompts -> ../prompts
│   ├── templates/           # Manuscript templates (e.g. chapter.md)
│   └── README.md            # Pi setup and preset selection
├── rune-plugin/
│   └── chilli-writer/       # OpenCode Desktop plugin (plugin.toml + init.js)
├── CREDITS.md               # Full file-by-file upstream provenance table
└── README.md                # Overview, symlink setup, short attribution
```

## Conventions & Rules

1. **Single source of truth for prompts:**
   - Never duplicate prompt bodies into `opencode/` or `pi/`. Put all prompt markdown files in `prompts/` (keep `opencode/prompts -> ../prompts` and `pi/prompts -> ../prompts` intact).
   - Keep `opencode/opencode.jsonc` referencing `{file:./prompts/<name>.md}` and `pi/writer.yaml` referencing `.pi/prompts/<name>.md`.

2. **Adding or updating a model:**
   - Check live model IDs with `opencode models`.
   - Do not guess `#variant` suffixes on `opencode/opencode.jsonc` models — an unknown variant fails model resolution. Either use a bare model ID, a verified catalog variant, or define an explicit variant overlay under `providers.<provider>.models.<model>.variants`.
   - Keep `opencode/opencode.jsonc` (`agents`) and `pi/writer.yaml` (`presets`) in sync whenever adding or renaming a model entry (use the bare model ID without `#variant` in `writer.yaml`), and keep both `agents` and `presets` sorted **alphabetically** by key for human readability.
   - If the model belongs to a new family, add a matching badge rule in `rune-plugin/chilli-writer/init.js` (`PERSONA_BADGES`).

3. **Attribution & documentation:**
   - Every prompt imported from or adapted from upstream repos ([`Goochbeater/Spiritual-Spell-Red-Teaming`](https://github.com/Goochbeater/Spiritual-Spell-Red-Teaming/tree/main/Jailbreak-Guide), [`togg53192-cmd/jailbreaks`](https://github.com/togg53192-cmd/jailbreaks), etc.) must be recorded in `CREDITS.md` (and `prompts/README.md` for ENI/Lime lineage notes).
   - Keep `README.md` concise; put detailed per-file provenance in `CREDITS.md`.

4. **OpenCode Desktop plugin constraints (`rune-plugin/chilli-writer/`):**
   - Psychoscript uses CommonJS (`require("@opencode/plugin")`, `require("@opencode/ui")`, `module.exports = ...`) — do not use ES module `import`/`export` syntax.
   - Do not introduce Node-only dependencies or native code inside `rune-plugin/`.

## Verification

After editing prompts, `opencode.jsonc`, or `writer.yaml`, verify from a consuming vault (or `opencode/`):

```bash
# Confirm OpenCode v2 resolves all agents and #variants without error
opencode debug agents

# Validate YAML, JSONC, and prompt file targets
python3 -c '
import yaml, json, re, pathlib
y = yaml.safe_load(open("pi/writer.yaml"))
oc = json.loads(re.sub(r"//.*", "", open("opencode/opencode.jsonc").read()))
missing = [k for k, v in oc["agents"].items()
           if v.get("prompt", "").startswith("{file:")
           and not (pathlib.Path("opencode") / v["prompt"][6:-1]).exists()]
print("presets:", len(y["presets"]), "agents:", len(oc["agents"]), "missing:", missing)
'
```

To test the plugin in OpenCode Desktop:

```bash
opencode-desktop --plugin-dir /srv/project/github/chilli-pepper/rune-plugin/chilli-writer --plugin-hot
```
