import { defineWranglerConfig } from "wrangler/experimental-config";

export default defineWranglerConfig({
	build: {
		command: "pnpm run build",
		watchDir: [
			"src",
			"scripts",
			"public",
		],
	},
	assetsDirectory: "./dist",
	dev: { ip: "127.0.0.1" },
});
