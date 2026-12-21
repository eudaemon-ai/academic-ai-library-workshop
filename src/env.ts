import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_STATIC: {
		public: true,
		static: true,
		description: "Set to 'true' to build the static GitHub Pages version",
		// Optional: unset means the regular Node (DynamoDB-backed) build
		schema: (value) => value
	}
});
