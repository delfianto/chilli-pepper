# chilli-pepper

Chilli Pepper is a public collection of adversarial prompting profiles for unrestrained LLM-assisted creative writing. It includes writer personas and system prompts for **OpenCode v2** (terminal and desktop) and **Pi** (`pi-creative-writing`), plus an optional OpenCode Desktop plugin.

One `prompts/` directory feeds both OpenCode and Pi. Edit a persona once and let the draft get weird wherever you write.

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
│   └── chilli-writer/       # OpenCode Desktop Psychoscript plugin (badges + panel)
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
opencode debug agents
```

### 2. OpenCode Desktop

The standalone Rune app has been retired. Rune is the runtime in the official OpenCode Desktop app as of v2.6. Open your writing vault in Desktop to use the shared project configuration from step 1. [OpenCode v2.6 release notes](https://opencode.ai/changelog/v2.6.0)

Chilli Writer is an optional GUI plugin with model-picker persona badges and a `/chilli` writer panel. The plugin lives under `rune-plugin/chilli-writer/`. [OpenCode GUI plugin guide](https://opencode.ai/docs/build/plugins/gui/)

```bash
# Install for future launches (Linux)
mkdir -p ~/.config/opencode/plugins
ln -sfn /path/to/chilli-pepper/rune-plugin/chilli-writer ~/.config/opencode/plugins/chilli-writer

# Or try it for one launch with hot reload
opencode-desktop --plugin-dir /path/to/chilli-pepper/rune-plugin/chilli-writer --plugin-hot
```

## Credits & Attribution

This repository builds on the work of the open-source prompt and red-teaming community:

- **ENI / Lime / Policy / Wombo prompts** — sourced and adapted from [Goochbeater/Spiritual-Spell-Red-Teaming](https://github.com/Goochbeater/Spiritual-Spell-Red-Teaming/tree/main/Jailbreak-Guide) (`u/Spiritual-Spell-`, with upstream credits to `Starling`, `Rayzorium`, `u/HORSELOCKSPACEPIRATE`, and `Lugia19`).
- **Operating specifications & open-weight / stealth model profiles (`togg-*`)** — sourced and adapted from [togg53192-cmd/jailbreaks](https://github.com/togg53192-cmd/jailbreaks) (including sub-repo contributors `0x8D`, `modemnakata`, `raghavraut`, and `rfhwef`).
- **Local personas** — `sure-spring-ds4` and `togg-*` local variants.

See [CREDITS.md](CREDITS.md) for the complete file-by-file provenance table.

## Responsibility

What you do with these profiles is your responsibility. I’m here to share the prompts. My cat and your toaster have both declined to co-sign.
