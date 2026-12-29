// For the health check of the container: the image may have neither curl nor wget, but it always has Node.
const { PORT = '3000', BASE_PATH = '' } = process.env;

try {
	const response = await fetch(`http://127.0.0.1:${PORT}${BASE_PATH}/health`, {
		signal: AbortSignal.timeout(4000)
	});
	process.exitCode = response.ok ? 0 : 1;
} catch {
	process.exitCode = 1;
}
