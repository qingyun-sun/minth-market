window.__ModuleLoader__.load({
	id: "minth-sample",
	factory: (require) => {
		const h = require("react").createElement;
		const NS = "minth-sample";
		function Icon({ size }) {
			return h("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true },
				h("rect", { x: 4, y: 4, width: 16, height: 16, rx: 3 }),
				h("path", { d: "M8 12h8M12 8v8" }));
		}
		function Page() {
			return h("div", { style: { padding: 32, lineHeight: 1.7 } },
				h("h1", { style: { fontSize: 20, margin: "0 0 8px" } }, "示例插件"),
				h("p", null, "安装成功。这个插件来自 github.com/qingyun-sun/minth-market，只用来验证从仓库安装插件的流程，可以放心卸载。"));
		}
		return {
			name: NS,
			inject: ["slots", "locale"],
			apply(ctx) {
				ctx.effect(() => ctx.locale.register(NS, { zh: { panel: "示例插件" }, en: { panel: "Sample" } }), NS + ": dictionaries");
				const t = ctx.locale.bind(NS);
				ctx.slots.inject("main", () => ctx.slots.register({ name: "main", key: NS, locale: NS, inject: () => ({}) }, () => h(Page)));
				ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({ name: "sidebar.panellist", id: NS, order: 3, label: () => t("panel"), locale: NS }, Icon));
			}
		};
	}
});
