import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "btx-blue",
		compatibilityDate: "2026-03-23",
		entrypoint: "./src/worker.ts",
		// Keep traffic on the custom domain. Flip this to true if you also want a workers.dev URL.
		workersDev: false,
		assets: {
			htmlHandling: "drop-trailing-slash",
			notFoundHandling: "404-page",
			runWorkerFirst: true,
		},
		domains: [
			"btx.blue",
		],
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
