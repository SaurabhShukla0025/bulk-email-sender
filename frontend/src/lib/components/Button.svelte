<script lang="ts">
	let {
		text,
		loading = false,
		onclick
	} = $props();
</script>

<button
	onclick={onclick}
	disabled={loading}
>
	{loading ? "Please wait..." : text}
</button>

<style>
	button {
		width: 100%;
		margin-top: 24px;
		padding: 12px;
		border: none;
		background: #2563eb;
		color: white;
		border-radius: 8px;
		cursor: pointer;
		font-size: 16px;
	}

	button:disabled {
		opacity: .6;
	}
</style>