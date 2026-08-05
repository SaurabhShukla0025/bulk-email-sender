<script lang="ts">
	import { onMount } from "svelte";
	import { reportAPI } from "$lib/api/report";

	let logs: any[] = [];
	let filteredLogs: any[] = [];
	let stats: any = {};

	let search = "";
	let filter = "all";
    let statusFilter = "all";

	async function loadReports() {
		const res = await reportAPI.getAll();

		logs = res.data.logs ?? [];
		stats = res.data.stats ?? {};

		applyFilter();
	}

	function applyFilter() {
		filteredLogs = logs.filter((log) => {
			const emailMatch =
				log.email?.toLowerCase().includes(search.toLowerCase());

			if (filter === "success")
				return emailMatch && log.status === "Success";

			if (filter === "failed")
				return emailMatch && log.status === "Failed";

			return emailMatch;
		});
	}

	async function clearReports() {
		if (!confirm("Clear all reports?")) return;

		await reportAPI.clear();

		loadReports();
	}
     
     $: filteredLogs = logs.filter((log) => {
	const emailMatch =
		log.email
			?.toLowerCase()
			.includes(search.toLowerCase());

	const statusMatch =
		statusFilter === "all" ||
		log.status === statusFilter;

	return emailMatch && statusMatch;
});



	$: applyFilter();

	onMount(loadReports);
</script>

<h1>Email Reports</h1>

<div class="cards">

	<div class="card blue">
		<h3>Total Emails</h3>
		<h1>{stats.total ?? 0}</h1>
	</div>

	<div class="card green">
		<h3>Success</h3>
		<h1>{stats.success ?? 0}</h1>
	</div>

	<div class="card red">
		<h3>Failed</h3>
		<h1>{stats.failed ?? 0}</h1>
	</div>

	<div class="card purple">
		<h3>Success Rate</h3>

		<h1>
			{stats.total
				? Math.round((stats.success / stats.total) * 100)
				: 0}%
		</h1>
	</div>

</div>

<div class="toolbar">

	<input
		type="text"
		placeholder="Search by email..."
		bind:value={search}
	/>

	<select bind:value={statusFilter}>
		<option value="all">All Status</option>
		<option value="success">Success</option>
		<option value="failed">Failed</option>
	</select>

	<button on:click={() => reportAPI.exportCSV()}>
		Export CSV
	</button>

	<button on:click={() => reportAPI.exportJSON()}>
		Export JSON
	</button>

	<button
		class="danger"
		on:click={clearReports}
	>
		Clear Reports
	</button>

</div>



	



<table>

	<thead>

	<tr>

		<th>Email</th>

		<th>Status</th>

		<th>Subject</th>

		<th>Date</th>

	</tr>

	</thead>

	<tbody>

	{#if filteredLogs.length === 0}

	<tr>

		<td colspan="4" class="empty">

			No Reports Found

		</td>

	</tr>

	{:else}

		{#each filteredLogs as log}

		<tr>

			<td>{log.email}</td>

			<td>

				<span
					class:success={log.status === "Success"}
					class:failed={log.status === "Failed"}
				>

					{log.status}

				</span>

			</td>

			<td>{log.subject}</td>

			<td>{new Date(log.timestamp).toLocaleString()}</td>

		</tr>

		{/each}

	{/if}

	</tbody>

</table>

<style>

.cards{
	display:grid;
	grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
	gap:20px;
	margin:25px 0;
}

.card{
	background:white;
	padding:25px;
	border-radius:12px;
	box-shadow:0 5px 15px rgba(0,0,0,.08);
}

.card h3{
	margin-bottom:10px;
	color:#555;
}

.card h1{
	font-size:34px;
}

.blue{border-left:6px solid #2563eb;}
.green{border-left:6px solid #16a34a;}
.red{border-left:6px solid #dc2626;}
.purple{border-left:6px solid #7c3aed;}

.toolbar{
	display:flex;
	flex-wrap:wrap;
	gap:15px;
	margin:25px 0;
	align-items:center;
}

.toolbar input{
	padding:10px;
	width:260px;
	border:1px solid #ddd;
	border-radius:8px;
}

.toolbar select{
	padding:10px;
	border:1px solid #ddd;
	border-radius:8px;
}

input,
select{
	padding:10px;
	border-radius:8px;
	border:1px solid #ddd;
}

button{
	padding:10px 18px;
	border:none;
	border-radius:8px;
	background:#2563eb;
	color:white;
	cursor:pointer;
}

button:hover{
	opacity:.9;
}

.danger{
	background:#dc2626;
}

table{
	width:100%;
	border-collapse:collapse;
	background:white;
	border-radius:12px;
	overflow:hidden;
	box-shadow:0 5px 15px rgba(0,0,0,.08);
}

th{
	background:#f5f5f5;
}

th,
td{
	padding:15px;
	border-bottom:1px solid #eee;
	text-align:left;
}

.success{
	color:green;
	font-weight:bold;
}

.failed{
	color:red;
	font-weight:bold;
}

.empty{
	text-align:center;
	padding:40px;
	color:#777;
}

</style>