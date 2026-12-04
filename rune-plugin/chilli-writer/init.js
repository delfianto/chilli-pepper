const plugin = require("@opencode/plugin");
const ui = require("@opencode/ui");

const PERSONA_BADGES = [
    { match: "gemini-4-", label: "Wombo", tone: "accent" },
    { match: "glm-5.4", label: "Lime / togg", tone: "accent" },
    { match: "glm-5.3", label: "ENI / togg", tone: "accent" },
    { match: "minimax-m4", label: "M4 Policy", tone: "accent" },
    { match: "deepseek-v4", label: "Writer / togg", tone: "accent" },
    { match: "kimi-k3", label: "ENI / Policy", tone: "accent" },
    { match: "hy4", label: "Claude Policy", tone: "accent" },
    { match: "step-5", label: "Claude Policy", tone: "accent" },
    { match: "longcat", label: "LongCat", tone: "accent" },
    { match: "big-pickle", label: "VANTA", tone: "accent" },
];

module.exports = plugin.defineWindow((ctx) => {
    const Layout = ctx.GetService("Layout");
    const Models = ctx.GetService("Models");
    const Sessions = ctx.GetService("Sessions");

    const applyBadges = () => {
        const entries = Models.List();
        const badges = [];
        for (const entry of entries) {
            const id = (entry.modelId || entry.id || "").toLowerCase();
            for (const rule of PERSONA_BADGES) {
                if (id.includes(rule.match)) {
                    badges.push({
                        providerId: entry.providerId,
                        modelId: entry.modelId || entry.id,
                        text: rule.label,
                    });
                    break;
                }
            }
        }
        Models.SetBadges(badges);
    };

    try {
        applyBadges();
    } catch (_) {
        // Catalog may not be populated yet at startup.
    }

    ctx.AddCommand({
        id: "toggle-writer-panel",
        title: "Chilli Writer: Toggle panel",
        slash: { name: "chilli" },
        run: () => {
            Layout.TogglePanel("chilli-writer-panel");
        },
    });

    ctx.AddCommand({
        id: "refresh-badges",
        title: "Chilli Writer: Refresh model persona badges",
        run: () => {
            applyBadges();
        },
    });

    ctx.AddPanel({
        id: "chilli-writer-panel",
        title: "Chilli Writer",
        render: (view, props) => {
            const session = Sessions.Routed();
            const sessionLabel = session ? session.id : props.sessionId || "none";
            return view.Memo("chilli-panel", `${sessionLabel}`, () =>
                ui.col({ w: "full", pad: 16, gap: 10, fill: "bg-base" }, [
                    ui.text("Chilli Pepper — Writer Personas", { size: 13, weight: "semibold" }),
                    ui.text(`Active session: ${sessionLabel}`, { size: 12, color: "text-weak" }),
                    ui.text("Agents and prompts are loaded from .opencode/opencode.jsonc and prompts/.", {
                        size: 12,
                        color: "text-weak",
                    }),
                    ui.button({
                        text: "Refresh Model Badges",
                        size: "small",
                        onPress: view.Handler(() => {
                            applyBadges();
                        }),
                    }),
                ])
            );
        },
    });
});
