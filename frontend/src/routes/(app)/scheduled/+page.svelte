<script lang="ts">
	import { onMount, onDestroy } from "svelte";
	import { scheduledAPI } from "$lib/api/scheduled";
	import { toast } from "svelte-sonner";

	let jobs: any[] = [];
	let loading = true;

	let refreshTimer: any;

	async function loadJobs() {
		try {
			const res = await scheduledAPI.getJobs();
			jobs = res.data ?? [];
		} catch (err) {
			console.error(err);
			toast.error("Unable to load scheduled jobs");
		} finally {
			loading = false;
		}
	}

	async function cancelJob(id: string) {
		if (!confirm("Cancel this scheduled job?")) return;

		try {
			await scheduledAPI.cancel(id);

			toast.success("Job cancelled");

			loadJobs();
		} catch {
			toast.error("Unable to cancel job");
		}
	}

	function badge(status: string) {
		switch ((status ?? "").toLowerCase()) {
			case "scheduled":
				return "scheduled";

			case "running":
				return "running";

			case "completed":
				return "completed";

			case "cancelled":
				return "cancelled";

			default:
				return "default";
		}
	}

	onMount(() => {
		loadJobs();

		refreshTimer = setInterval(loadJobs, 15000);
	});

	onDestroy(() => {
		clearInterval(refreshTimer);
	});
</script>



<h1>Scheduled Jobs</h1>

{#if loading}

<p>Loading...</p>

{:else if jobs.length===0}

<div class="empty">

	<h2>No Scheduled Jobs</h2>

	<p>You don't have any scheduled campaigns.</p>

</div>

{:else}



<div class="toolbar">

	<button class="refresh" onclick={loadJobs}>
		Refresh
	</button>

</div>

<table>

<thead>

<tr>

<th>Job ID</th>
<th>Status</th>
<th>Scheduled</th>
<th>Recipients</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{#each jobs as job}

<tr>

<td>

{job.id.slice(0,10)}...

</td>

<td>

<span class={`badge ${badge(job.status)}`}>

{job.status}

</span>

</td>

<td>

{new Date(job.scheduledTime).toLocaleString()}

</td>

<td>

{job.contactCount}

</td>

<td>

<button

disabled={job.status==="completed" || job.status==="cancelled"}

onclick={() => cancelJob(job.id)}

>

Cancel

</button>

</td>

</tr>

{/each}

</tbody>

</table>




{/if}

<style>

table{

	width:100%;

	border-collapse:collapse;

	background:white;

	border-radius:10px;

	overflow:hidden;

}

th,td{

	padding:15px;

	border-bottom:1px solid #eee;

	text-align:left;

}

button{

	padding:8px 16px;

	background:#ef4444;

	color:white;

	border:none;

	border-radius:6px;

	cursor:pointer;

}

.empty{

	background:white;

	padding:40px;

	border-radius:10px;

	text-align:center;

}

.toolbar{
	display:flex;
	justify-content:flex-end;
	margin-bottom:20px;
}

.refresh{
	background:#2563eb;
}

.badge{
	padding:6px 12px;
	border-radius:20px;
	font-size:13px;
	font-weight:600;
	color:white;
}

.scheduled{
	background:#2563eb;
}

.running{
	background:#16a34a;
}

.completed{
	background:#6b7280;
}

.cancelled{
	background:#dc2626;
}

.default{
	background:#475569;
}

button:disabled{
	opacity:.5;
	cursor:not-allowed;
}

</style>