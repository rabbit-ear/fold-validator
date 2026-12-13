<script lang="ts">
	import FilePanel from "./FilePanel.svelte";
	import StylePanel from "./StylePanel.svelte";
	import AboutPanel from "./AboutPanel.svelte";
	import { ColorMode } from "../../general/types.ts";
	import { Renderer } from "../../stores/view.svelte.ts";
	import "./panel.css";

	let showPanel = $state(false);
	const toggle = () => showPanel = !showPanel;

  const toggleDarkLight = () => {
    const root = document.documentElement;
    
    // Check current explicit theme, or fall back to OS preference
    const currentTheme = root.getAttribute('data-theme') || 
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
    Renderer.CPColorMode = nextTheme === "dark" ? ColorMode.dark : ColorMode.light;
    
    root.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
  };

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
      <div>
        <button onclick={() => toggleDarkLight()}>☀︎ ☽</button>
        <!-- <button onclick={() => toggleDarkLight()}>☽</button> -->
      </div>
		</header>

		<FilePanel />
		<StylePanel />
    <AboutPanel />
	</aside>
</div>
