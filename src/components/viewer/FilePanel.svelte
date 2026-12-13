<script lang="ts">
  import file from "../../stores/file.svelte.ts";
  import { fileDialogDidUpdate } from "../../general/filemanager.svelte.ts";
</script>

<div class="container">

  <p>drag and drop file, or:</p>
  <input type="file" onchange={(e) => fileDialogDidUpdate(e?.target?.files)} />

	{#if file.frame_count > 1}
		<h2>frame: <span class="value">{file.frame_number+1}/{file.frame_count}</span></h2>
  {/if}

	{#if file.frame_count > 6}
		<input
			type="range"
			min=0
			max={file.frame_count - 1}
			step=1
			bind:value={file.frame_number}/>
	{:else if file.frame_count > 1}
    <div class="radio-row">
      {#each { length: file.frame_count }, i}
        <button
          class="radio"
          onclick={() => { file.frame_number = i; }}
          data-highlighted={ file.frame_number == i }
          >{i + 1}</button>
      {/each}
    </div>
	{/if}

</div>
