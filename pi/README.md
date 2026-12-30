# Pi writing profiles

This folder gives [pi-creative-writing](https://github.com/delfianto/pi-creative-writing) a set of writer presets for your vault or writing project. [`writer.yaml`](writer.yaml) pairs each preset with a model and a shared persona from the [prompt catalog](../prompts/README.md). The [chapter template](templates/chapter.md) supplies the heading and frontmatter for new chapter files.

## Setup

From the root of your writing project, install the extension with Pi.

```bash
pi install -l git:github.com/delfianto/pi-creative-writing
```

Follow the [vault setup](../README.md#integration) to link `writer.yaml`, `prompts/`, and `templates/` into the project’s `.pi/` directory. Start `pi` from that project root. Inside Pi, use `/writer config` to check the loaded config and file paths, then `/writer preset` to choose a persona and model. The preset’s provider and model need to be available in your Pi installation.

## Project settings

Put project-specific changes in `writer.override.yaml` at the project root so you can keep using the shared presets. The shared config looks for `AGENTS_WREN.md` for style rules and `.agents/skills/story-spec/scripts/validate_beat.py` for beat validation. Set those paths for your own project and use `/writer config` to find missing files. [Project overrides](https://github.com/delfianto/pi-creative-writing/blob/main/docs/configuration.md#shared-configuration-and-project-overrides) · [Writing workflow](https://github.com/delfianto/pi-creative-writing/blob/main/docs/workflow.md)
