<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	const dispatch = createEventDispatcher();

	let form = {
		name: '',
		host: '',
		port: 587,
		user: '',
		pass: '',
		fromEmail: '',
		fromName: '',
		secure: false,
		isDefault: true
	};

	function submit() {
		console.log("✅ Save button clicked");
		console.log(form);

		dispatch('save', { ...form });
	}

	function testConnection() {
		console.log("✅ Test button clicked");
		console.log(form);

		dispatch('test', { ...form });
	}
</script>

<div class="form">
	<h2>SMTP Configuration</h2>

	<input
		bind:value={form.name}
		placeholder="Configuration Name"
	/>

	<input
		bind:value={form.host}
		placeholder="SMTP Host"
	/>

	<input
		type="number"
		bind:value={form.port}
		placeholder="Port"
	/>

	<input
		bind:value={form.user}
		placeholder="SMTP Username"
	/>

	<input
		type="password"
		bind:value={form.pass}
		placeholder="Password"
	/>

	<input
		bind:value={form.fromEmail}
		placeholder="From Email"
	/>

	<input
		bind:value={form.fromName}
		placeholder="From Name"
	/>

	<label>
		<input
			type="checkbox"
			bind:checked={form.secure}
		/>
		Use Secure Connection
	</label>

	<div class="buttons">
		<button type="button" onclick={testConnection}>
			Test Connection
		</button>

		<button type="button" onclick={submit}>
			Save Configuration
		</button>
	</div>
</div>

<style>
	.form {
		background: white;
		padding: 30px;
		border-radius: 12px;
		box-shadow: 0 5px 10px rgba(0, 0, 0, 0.08);
		display: flex;
		flex-direction: column;
		gap: 15px;
		max-width: 700px;
	}

	input {
		padding: 12px;
		border: 1px solid #ddd;
		border-radius: 8px;
		font-size: 15px;
	}

	label {
		display: flex;
		align-items: center;
		gap: 10px;
		font-size: 15px;
	}

	.buttons {
		display: flex;
		gap: 15px;
	}

	button {
		padding: 12px 18px;
		border: none;
		border-radius: 8px;
		cursor: pointer;
		background: #2563eb;
		color: white;
		font-size: 15px;
	}

	button:hover {
		background: #1d4ed8;
	}
</style>