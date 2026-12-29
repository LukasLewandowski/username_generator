<script lang="ts">
	let { children } = $props();
	const version = __APP_VERSION__;
</script>

<svelte:head>
	<title>Username Generator</title>
</svelte:head>

{@render children()}

<div class="bmc-container">
	<script
		type="text/javascript"
		src="https://cdnjs.buymeacoffee.com/1.0.0/button.prod.min.js"
		data-name="bmc-button"
		data-slug="lukaszl"
		data-color="#061020"
		data-emoji="☕"
		data-font="Cookie"
		data-text="Buy me a coffee"
		data-outline-color="#ffffff"
		data-font-color="#ffffff"
		data-coffee-color="#FFDD00"
	></script>
</div>

<div class="version">v{version}</div>

<style>
	:global(body) {
		margin: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell,
			'Open Sans', 'Helvetica Neue', sans-serif;
		-webkit-font-smoothing: antialiased;
		-moz-osx-font-smoothing: grayscale;
		position: relative;
		min-height: 100vh;
	}

	:global(*) {
		box-sizing: border-box;
	}

	.bmc-container {
		position: fixed;
		bottom: 24px;
		left: 24px;
		z-index: 1000;
		transition: transform 0.2s ease;
	}

	.bmc-container:hover {
		transform: scale(1.05);
	}

	.version {
		position: fixed;
		right: 24px;
		bottom: 24px;
		z-index: 10;
		color: rgba(255, 255, 255, 0.85);
		font-size: 0.8rem;
	}

	@media (max-width: 640px) {
		.version {
			position: absolute;
			right: 16px;
			bottom: 16px;
		}

		.bmc-container {
			position: absolute;
			bottom: 16px;
			left: 16px;
			transform: scale(0.75);
			transform-origin: bottom left;
			z-index: 10;
		}

		.bmc-container:hover {
			transform: scale(0.8);
		}
	}
</style>
