<script lang="ts">
	import { untrack } from "svelte";
	import {
		RenderPerspective,
		RenderStyle,
	} from "../../general/types.ts";
	import { Renderer } from "../../stores/view.svelte.ts";
	import file from "../../stores/file.svelte.ts";

	let isShowingFoldedRender = $derived(
		Renderer.FrameClass === RenderStyle.foldedForm
		|| Renderer.FrameClass === RenderStyle.translucent
	);

  const wrongStyleWarning = $derived.by(() => {
    if (file.frame_style === "foldedForm" && Renderer.FrameClass === "creasePattern") {
      return "inferred to be a folded model, rendering may contain errors";
    }
    return "";
  });

	const setFrameClassFolded = () => {
		// if (Renderer.FrameClass === RenderStyle.creasePattern) {
		// 	Renderer.FrameClass = RenderStyle.foldedForm;
		// }
    Renderer.FrameClass = RenderStyle.foldedForm;
	};

	let strokeWidthSlider = $state(5);
	let layerNudgeSlider = $state(6);

	$effect(() => {
		Renderer.StrokeWidth = Math.pow(2, strokeWidthSlider) / 1e5;
	});

	$effect(() => {
		Renderer.LayerNudge = Math.pow(2, layerNudgeSlider) / 1e6;
	});

	$effect(() => {
		const strokeWidthGuess = file.frame_stroke_width;
		let newStrokeWidth: number = 0;
		untrack(() => {
			// invert this: Math.pow(2, strokeWidthSlider) / 1e5;
			strokeWidthSlider = Math.log2(strokeWidthGuess * 1e5);
			newStrokeWidth = Math.pow(2, strokeWidthSlider) / 1e5;
		});
		Renderer.StrokeWidth = newStrokeWidth;
  });

	$effect(() => {
		// find a decent spacing between layers (LayerNudge)
    const layer_nudge = file.frame_layer_nudge;
    let newLayerNudge: number = 0;
    untrack(() => {
      layerNudgeSlider = Math.log2(layer_nudge * 1e6);
      newLayerNudge = Math.pow(2, layerNudgeSlider) / 1e6;
    });
    Renderer.LayerNudge = newLayerNudge;
	});
</script>

<div class="container">

	<!-- {#if $Perspective === RenderPerspective.perspective}
		<span>field of view:</span>
		<input type="text" placeholder="field of view" bind:value={$FOV}>
		<br/>
	{/if} -->

	<!-- <input id="checkbox-flip-over" type="checkbox" bind:checked={$FlipCameraZ} />
	<label for="checkbox-flip-over">flip over</label> -->

	<p>rendering</p>
	<div class="radio-row">
		<!-- <button -->
		<!-- 	class="radio" -->
		<!-- 	onclick={() => setFrameClassDetect()} -->
		<!-- 	data-highlighted={Renderer.FrameClass === RenderStyle.detect} -->
		<!-- 	>detect</button> -->
		<button
			class="radio"
			onclick={() => setFrameClassFolded()}
			data-highlighted={Renderer.FrameClass === RenderStyle.foldedForm
        || Renderer.FrameClass === RenderStyle.translucent}
			>folded</button>
		<button
			class="radio"
			onclick={() => Renderer.FrameClass = RenderStyle.creasePattern}
			data-highlighted={Renderer.FrameClass === RenderStyle.creasePattern}
			>CP</button>
	</div>
	<!-- <div class="radio-row"> -->
	<!-- 	<button -->
	<!-- 		class="radio" -->
	<!-- 		onclick={() => {}} -->
	<!-- 		data-highlighted={!isShowingFoldedRender} -->
	<!-- 		>detect</button> -->
	<!-- 	<button -->
	<!-- 		class="radio" -->
	<!-- 		onclick={() => setFrameClassFolded()} -->
	<!-- 		data-highlighted={isShowingFoldedRender} -->
	<!-- 		>folded</button> -->
	<!-- 	<button -->
	<!-- 		class="radio" -->
	<!-- 		onclick={() => Renderer.FrameClass = RenderStyle.creasePattern} -->
	<!-- 		data-highlighted={Renderer.FrameClass === RenderStyle.creasePattern} -->
	<!-- 		>CP</button> -->
	<!-- </div> -->

  {#if wrongStyleWarning !== ""}
    <div class="warning">
      <span>{wrongStyleWarning}</span>
    </div>
  {/if}

	<div class="radio-row">
		<button
			class="radio"
			onclick={() => Renderer.Perspective = RenderPerspective.orthographic}
			data-highlighted={Renderer.Perspective === RenderPerspective.orthographic}
			>2D</button>
		<button
			class="radio"
			onclick={() => Renderer.Perspective = RenderPerspective.perspective}
			data-highlighted={Renderer.Perspective === RenderPerspective.perspective}
			>3D</button>
	</div>

	{#if Renderer.FrameClass === RenderStyle.creasePattern}
    <p>stroke width</p>
		<input
			type="range"
			min="1"
			max="20"
			step="0.01"
			bind:value={strokeWidthSlider} />
	{/if}

	{#if isShowingFoldedRender}
		<div class="radio-row">
			<button
				class="radio"
				onclick={() => Renderer.FrameClass = RenderStyle.foldedForm}
				data-highlighted={Renderer.FrameClass !== RenderStyle.translucent}
				>solid</button>
			<button
				class="radio"
				onclick={() => Renderer.FrameClass = RenderStyle.translucent}
				data-highlighted={Renderer.FrameClass === RenderStyle.translucent}
				>clear</button>
		</div>

		<p>paper color</p>
		<div class="row">
			<input
				type="color"
				id="color-paper-front"
				title="paper-front"
				bind:value={Renderer.FrontColor} />
			<input
				type="color"
				id="color-paper-back"
				title="paper-back"
				bind:value={Renderer.BackColor} />
			<button class="swap" onclick={() => [Renderer.FrontColor, Renderer.BackColor] = [Renderer.BackColor, Renderer.FrontColor]}>
				<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
					<path d="M17.87,54.839C21.262,55.828 29.583,57.569 37.011,56.599C42.415,55.894 47.313,53.752 50.418,49.723C52.556,46.95 53.953,43.241 53.871,38.234C53.866,37.909 53.867,37.312 53.871,36.523L53.906,31.218L43.296,31.151L43.263,36.455C43.257,37.355 43.257,38.036 43.263,38.407C43.296,40.492 42.723,41.969 42.016,43.246C40.918,45.227 38.163,47.804 35.663,49.082C31.976,50.968 25.214,52.638 21.139,52.969C13.82,53.564 12.778,53.354 12.778,53.354L17.87,54.839Z"/>
					<path d="M29.558,23.098L14.917,46.804L1.054,22.773L29.558,23.098Z"/>
					<path d="M34.182,41.144L48.822,17.438L62.685,41.469L34.182,41.144Z"/>
					<path d="M45.938,9.359C42.546,8.37 34.226,6.629 26.797,7.598C21.393,8.304 16.496,10.446 13.391,14.475C11.252,17.248 9.856,20.957 9.938,25.964C9.942,26.289 9.941,26.886 9.937,27.675L9.903,32.98L20.512,33.047L20.545,27.743C20.552,26.843 20.552,26.162 20.545,25.791C20.512,23.706 21.086,22.229 21.792,20.952C22.89,18.971 25.645,16.394 28.145,15.115C31.832,13.23 38.594,11.56 42.67,11.229C49.989,10.634 51.03,10.844 51.03,10.844L45.938,9.359Z"/>
				</svg>
			</button>
		</div>

		<!--
		<span>opacity</span><input
			type="range"
			min="0"
			max="1"
			step="0.01"
			bind:value={$opacity} />
		-->
	{/if}

	{#if isShowingFoldedRender}
		<div>
			<input
				type="checkbox"
				id="checkbox-show-folded-faces"
				bind:checked={Renderer.ShowFoldedFaces} />
			<label for="checkbox-show-folded-faces">faces</label>
		</div>
		<div>
			<input
				type="checkbox"
				id="checkbox-show-folded-faces-outlines"
				bind:checked={Renderer.ShowFoldedFaceOutlines}
				disabled={!Renderer.ShowFoldedFaces} />
			<label for="checkbox-show-folded-faces-outlines">face outlines</label>
		</div>
		<div>
			<input
				type="checkbox"
				id="show-folded-creases"
				bind:checked={Renderer.ShowFoldedCreases} />
			<label for="show-folded-creases">creases</label>
		</div>

		<p>stroke</p>
		<input
			type="range"
			min="1"
			max="20"
			step="0.01"
			id="slider-stroke-width"
			bind:value={strokeWidthSlider}
			disabled={!Renderer.ShowFoldedCreases} />
	{/if}

	<!-- {#if isShowingFoldedRender -->
	<!-- 	&& Frame.value !== undefined -->
	<!-- 	&& (Frame.value.faceOrders || Frame.value.faces_layer)} -->
	<!-- {#if isShowingFoldedRender && file.fold !== undefined && file.frame_has_orders} -->
	{#if isShowingFoldedRender}
		<p>layers</p>
		<div>
			<input
				type="range"
				min="1"
				max="20"
				step="0.01"
				id="slider-layer-nudge"
				bind:value={layerNudgeSlider} />
		</div>
		<div>
			<input
				type="text"
				class="long-input"
				bind:value={Renderer.LayerNudge} />
		</div>
	{/if}
</div>

<style>
	.row {
		display: flex;
		flex-direction: row;
		align-items: center;
	}
</style>
