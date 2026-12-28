import { defineEnvVars } from '@sveltejs/kit/env';

// Both are optional: without a key the API route returns an error, and the model has a default.
export const variables = defineEnvVars({
	GROQ_API_KEY: {
		description: 'Groq API key used by /api/generate-ai',
		schema: (value) => value
	},
	GROQ_MODEL: {
		description: 'Groq model ID; the route falls back to its default when unset',
		schema: (value) => value
	}
});
