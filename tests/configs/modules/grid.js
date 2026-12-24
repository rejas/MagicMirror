const hello = (text, options) => ({ module: "helloworld", config: { text }, ...options });

const config = {
	address: "0.0.0.0",
	ipWhitelist: [],
	gridRows: 10,
	gridColumns: 4,
	modules: [
		hello("placed", { grid: "3 / 2 / 5 / 4", classes: "placed" }),
		hello("stacked second", { grid: "6 / 1 / 9 / 3", order: 2, classes: "second" }),
		hello("stacked first", { grid: "6/1/9/3", order: 1, classes: "first" }),
		hello("unbreakable".repeat(16), { grid: "9 / 1 / 10 / 2", classes: "long" }),
		hello("invalid", { grid: "clock-area", classes: "invalid" }),
		hello("both", { grid: "1 / 1 / 2 / 2", position: "top_left", classes: "both" })
	]
};

/*************** DO NOT EDIT THE LINE BELOW ***************/
if (typeof module !== "undefined") {
	module.exports = config;
}
