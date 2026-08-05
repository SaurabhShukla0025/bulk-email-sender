<script lang="ts">
	let {
		label,
		type = "text",
		value = $bindable("")
	} = $props();
</script>

<label>{label}</label>

<input
	type={type}
	bind:value
/>

<style>
	label {
		display: block;
		margin-top: 16px;
		font-weight: 600;
	}

	input {
		width: 100%;
		padding: 12px;
		border-radius: 8px;
		border: 1px solid #ccc;
		margin-top: 6px;
		box-sizing: border-box;
	}
</style>