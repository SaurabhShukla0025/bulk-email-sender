<script lang="ts">
	let { title, subtitle, children } = $props();
</script>

<div class="container">
	<div class="card">
		<h1>{title}</h1>
		<p>{subtitle}</p>

		{@render children()}
	</div>
</div>

<style>
	.container {
		height: 100vh;
		display: flex;
		justify-content: center;
		align-items: center;
		background: #f4f6f9;
	}

	.card {
		width: 420px;
		background: white;
		padding: 2rem;
		border-radius: 12px;
		box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
	}

	h1 {
		margin-bottom: 8px;
	}

	p {
		color: gray;
		margin-bottom: 20px;
	}
</style>