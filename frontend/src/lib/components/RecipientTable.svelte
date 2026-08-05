<script lang="ts">
	export let recipients: any[] = [];

	let search = "";

	$: filteredRecipients = recipients.filter((person) => {
		const email = (person.email ?? "").toLowerCase();
		const name = (person.name ?? "").toLowerCase();

		return (
			email.includes(search.toLowerCase()) ||
			name.includes(search.toLowerCase())
		);
	});
</script>

<div class="card">
	<div class="header">
		<h3>Recipients ({filteredRecipients.length})</h3>

		<input
			bind:value={search}
			placeholder="Search recipient..."
		/>
	</div>

	{#if filteredRecipients.length === 0}
		<p>No recipients found.</p>
	{:else}
		<table>
			<thead>
				<tr>
					<th>#</th>
					<th>Name</th>
					<th>Email</th>
				</tr>
			</thead>

			<tbody>
				{#each filteredRecipients as person, i}
					<tr>
						<td>{i + 1}</td>
						<td>{person.name}</td>
						<td>{person.email}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	{/if}
</div>

<style>
.card{
	background:white;
	padding:20px;
	border-radius:10px;
	border:1px solid #ddd;
}

.header{
	display:flex;
	justify-content:space-between;
	align-items:center;
	margin-bottom:15px;
}

input{
	padding:8px 12px;
	border:1px solid #ddd;
	border-radius:8px;
	width:250px;
}

table{
	width:100%;
	border-collapse:collapse;
}

th,td{
	padding:10px;
	border-bottom:1px solid #eee;
	text-align:left;
}

th{
	background:#f8fafc;
}
</style>