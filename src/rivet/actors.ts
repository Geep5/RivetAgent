import { actor, setup, event } from "rivetkit";

export const counter = actor({
	state: {
		count: 0,
	},
	events: {
		newCount: event<number>(),
	},
	actions: {
		increment: (c, x: number) => {
			if (!Number.isFinite(x)) {
				throw new Error("increment value must be a finite number");
			}

			const delta = Math.trunc(x);
			c.state.count += delta;
			c.broadcast("newCount", c.state.count);
			return c.state.count;
		},
		getCount: (c) => c.state.count,
	},
});

export const registry = setup({
	use: { counter },
});
