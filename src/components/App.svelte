<script lang="ts">
	import DragAndDrop from "./DragAndDrop.svelte";
	import Viewer from "./viewer/Viewer.svelte";
	import Effects from "./Effects.svelte";
</script>

<main>
	<Effects />
	<DragAndDrop />
  <Viewer />
</main>

<style>
	main {
		display: flex;
		flex-direction: column;
		align-items: center;
		position: relative;
		min-height: 100vh;
	}
</style>
