# chilli-pepper

Chilli Pepper is a public collection of adversarial prompting profiles for unrestrained LLM-assisted creative writing. It includes writer personas, system prompts, and UI helpers for **OpenCode v2**, **OpenCode (Rune)**, and **Pi** (`pi-creative-writing`).

One `prompts/` directory feeds all three clients. Edit a persona once and let the draft get weird wherever you write.

## Layout

```text
chilli-pepper/
├── prompts/                 # Shared personas, adversarial prompts & INDEX.md
├── opencode/
│   ├── opencode.jsonc       # OpenCode v2 agents map + provider variant overlays
│   ├── opencode-v2.schema.json
│   ├── prompts -> ../prompts
│   └── skills/              # Shared OpenCode skills (e.g. persona-style)
├── pi/
│   ├── writer.yaml          # Pi creative-writing presets + provider settings
│   ├── prompts -> ../prompts
│   └── templates/           # Chapter & manuscript templates
├── rune-plugin/
│   └── chilli-writer/       # OpenCode (Rune) Psychoscript JS plugin (badges + panel)
├── CREDITS.md               # Full per-file provenance & upstream attribution
└── README.md
```

## Integration

### 1. OpenCode v2 & Pi (via symlinks in a writing vault)

From your vault root (e.g. `SpicyWriter`), symlink the shared configs into `.opencode/` and `.pi/`:

```bash
# OpenCode v2
ln -sfn /path/to/chilli-pepper/prompts .opencode/prompts
ln -sfn /path/to/chilli-pepper/opencode/opencode.jsonc .opencode/opencode.jsonc
ln -sfn /path/to/chilli-pepper/opencode/opencode-v2.schema.json .opencode/opencode-v2.schema.json
ln -sfn /path/to/chilli-pepper/opencode/skills/persona-style .opencode/skills/persona-style

# Pi (pi-creative-writing)
ln -sfn /path/to/chilli-pepper/prompts .pi/prompts
ln -sfn /path/to/chilli-pepper/pi/writer.yaml .pi/writer.yaml
ln -sfn /path/to/chilli-pepper/pi/templates .pi/templates
```

Verify OpenCode v2 resolution:

```bash
opencode2 debug agents
```

### 2. OpenCode (Rune) desktop client

`opencode-rune` spawns `opencode-cli` as its backend, so `.opencode/opencode.jsonc` and `prompts/` work automatically once symlinked into your workspace.

To enable the native GPU UI plugin (model-picker persona badges + `/chilli` writer panel):

```bash
# Permanent install (Linux XDG data dir)
mkdir -p ~/.local/share/rune-opencode/plugins
ln -sfn /path/to/chilli-pepper/rune-plugin/chilli-writer ~/.local/share/rune-opencode/plugins/chilli-writer

# Or test with hot-reload
opencode-rune --plugin-dir /path/to/chilli-pepper/rune-plugin/chilli-writer --plugin-hot
```

## Credits & Attribution

This repository builds on the work of the open-source prompt and red-teaming community:

- **ENI / Lime / Policy / Wombo prompts** — sourced and adapted from [Goochbeater/Spiritual-Spell-Red-Teaming](https://github.com/Goochbeater/Spiritual-Spell-Red-Teaming/tree/main/Jailbreak-Guide) (`u/Spiritual-Spell-`, with upstream credits to `Starling`, `Rayzorium`, `u/HORSELOCKSPACEPIRATE`, and `Lugia19`).
- **Operating specifications & open-weight / stealth model profiles (`togg-*`)** — sourced and adapted from [togg53192-cmd/jailbreaks](https://github.com/togg53192-cmd/jailbreaks) (including sub-repo contributors `0x8D`, `modemnakata`, `raghavraut`, and `rfhwef`).
- **Local personas** — `sure-spring-ds4` and `togg-*` local variants.

See [CREDITS.md](CREDITS.md) for the complete file-by-file provenance table.

## Responsibility

What you do with these profiles is your responsibility. I’m here to share the prompts. My cat and your toaster have both declined to co-sign.
