import type { RequestHandler } from './$types';

/** Says only that the server answers. It does not call Groq, so an outage there never restarts the app. */
export const GET: RequestHandler = () =>
	Response.json(
		{ status: 'ok', version: __APP_VERSION__ },
		{ headers: { 'cache-control': 'no-store' } }
	);
