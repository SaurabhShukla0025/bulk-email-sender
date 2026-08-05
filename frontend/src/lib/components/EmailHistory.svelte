<script lang="ts">
	import { onMount } from "svelte";
	import api from "$lib/api/client";

	let jobs: any[] = [];
	let loading = true;
	let error = "";

	async function loadHistory() {
		try {
			loading = true;

			const res = await api.get("/scheduled-jobs");

			jobs = res.data.data || [];
		} catch (err: any) {
			error =
				err.response?.data?.message ??
				"Failed to load history";
		} finally {
			loading = false;
		}
	}

	onMount(loadHistory);
</script>

<div class="card">
	<h2>Email History</h2>

	{#if loading}
		<p>Loading...</p>

	{:else if error}
		<p class="error">{error}</p>

	{:else if jobs.length === 0}
		<p>No email campaigns found.</p>

	{:else}
		<table>
			<thead>
				<tr>
					<th>Job ID</th>
					<th>Status</th>
					<th>Scheduled Time</th>
				</tr>
			</thead>

			<tbody>
				{#each jobs as job}
					<tr>
						<td>{job.id}</td>
						<td>{job.status}</td>
						<td>{job.scheduledTime}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>

<style>
.card{
	background:white;
	padding:25px;
	border-radius:10px;
	margin-top:25px;
}

table{
	width:100%;
	border-collapse:collapse;
}

th,td{
	padding:12px;
	border:1px solid #ddd;
	text-align:left;
}

.error{
	color:red;
}
</style>