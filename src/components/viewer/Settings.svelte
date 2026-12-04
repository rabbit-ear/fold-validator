<script lang="ts">
	import FilePanel from "./FilePanel.svelte";
	import StylePanel from "./StylePanel.svelte";
	import "./panel-dark.css";

	let showPanel = $state(false);
	const toggle = () => showPanel = !showPanel;
</script>

<div class="settings-panel" data-open={showPanel}>
	<button class="corner" onclick={toggle} aria-label="show panel"></button>

	<aside class="panel" inert={!showPanel}>
		<header class="panel-header">
			<button class="collapse" onclick={toggle} aria-label="hide panel">
				<svg viewBox="0 0 10 10" aria-hidden="true">
          <path d="M0 0H10L0 10Z" />
        </svg>
			</button>
		</header>

		<FilePanel />
		<hr />
		<StylePanel />
	</aside>
</div>
