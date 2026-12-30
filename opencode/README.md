# OpenCode writer profiles

[opencode.jsonc](opencode.jsonc) defines the writer agents for OpenCode 2 in the terminal and on Desktop. Each agent picks a model and points its `system` field at a shared prompt. For example, `{file:./prompts/eni-writer.md}` loads that prompt from the directory beside the config.

Follow the [vault setup](../README.md#integration) to link the config and prompts into your workspace. Edit a prompt to change the persona everywhere it’s used. To switch models, change the agent’s `model` in `opencode.jsonc` and update the matching Pi preset in [writer.yaml](../pi/writer.yaml).

## Models and reasoning

An agent’s `model` can include a variant as `provider/model#variant`. Variant names belong to the individual model. Use the bare model ID for its default settings, or use a variant it exposes in your catalog. This repo also defines some variants under `providers.<provider>.models.<model>.variants`. If you switch agents in an existing session, check the model picker too. OpenCode keeps the session’s selected model separately. [OpenCode agents guide](https://opencode.ai/docs/agents/#model) · [Model variants](https://opencode.ai/docs/models/#variants)

From your vault root, list the available models and inspect the loaded agents.

```bash
opencode models
opencode debug agents
```

## Prompts and credits

See the [prompt catalog](../prompts/README.md) for the shared personas and [credits](../CREDITS.md) for where they came from.
