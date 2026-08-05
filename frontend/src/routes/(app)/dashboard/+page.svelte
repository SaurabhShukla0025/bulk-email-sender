<script lang="ts">
	import { onMount } from "svelte";
	import StatCard from "$lib/components/StatCard.svelte";
	import { smtpAPI } from "$lib/api/smtp";
	import { sendAPI } from "$lib/api/send";

	let user = {
		name: "Loading..."
	};

	let stats = {
		smtp: 0,
		scheduled: 0,
		emails: 0,
		reports: 0
	};

	let loading = true;

	onMount(async () => {
		await Promise.all([
			loadUser(),
			loadSMTP(),
			loadScheduled()
		]);

		loading = false;
	});

	async function loadUser() {
		try {
			const res = await fetch("http://localhost:3000/user/info", {
				credentials: "include"
			});

			const data = await res.json();

			if (data.success) {
				user = data.user;
			}
		} catch (err) {
			console.error(err);
		}
	}

	async function loadSMTP() {
		try {
			const res = await smtpAPI.getAll();
			stats.smtp = res.userConfigs.length;
		} catch {}
	}

	async function loadScheduled() {
		try {
			const res = await sendAPI.getScheduledJobs();

			if (res.success) {
				stats.scheduled = res.data.length;
			}
		} catch {}
	}
</script>

<h1>Dashboard</h1>

<p class="welcome">
	Welcome back,
	<strong>{user.name}</strong>
</p>

<div class="grid">

	<StatCard
		title="SMTP Accounts"
		value={loading ? "..." : stats.smtp}
		color="#2563eb"
	/>

	<StatCard
		title="Emails Sent"
		value={loading ? "..." : stats.emails}
		color="#16a34a"
	/>

	<StatCard
		title="Scheduled Jobs"
		value={loading ? "..." : stats.scheduled}
		color="#ea580c"
	/>

	<StatCard
		title="Reports"
		value={loading ? "..." : stats.reports}
		color="#9333ea"
	/>

</div>

<div class="dashboard-row">

	<div class="panel">
		<h2>📈 Activity</h2>

		<div class="empty">
			No activity yet.
		</div>
	</div>

	<div class="panel">
		<h2>📊 Recent Campaigns</h2>

		<div class="empty">
			No campaigns sent yet.
		</div>
	</div>

</div>

<div class="dashboard-row">

	<div class="panel">
		<h2>📅 Upcoming Scheduled Emails</h2>

		<div class="empty">
			No scheduled emails.
		</div>
	</div>

	<div class="panel">
		<h2>⚙️ SMTP Status</h2>

		{#if stats.smtp > 0}
			<div class="success">
				✅ {stats.smtp} SMTP configuration configured
			</div>
		{:else}
			<div class="warning">
				⚠️ No SMTP configured
			</div>
		{/if}

	</div>

</div>

<style>

h1{
	margin-bottom:5px;
}

.welcome{
	margin-bottom:25px;
	color:#666;
}

.grid{
	display:grid;
	grid-template-columns:repeat(auto-fit,minmax(220px,1fr));
	gap:20px;
	margin-bottom:30px;
}

.dashboard-row{
	display:grid;
	grid-template-columns:1fr 1fr;
	gap:20px;
	margin-top:20px;
}

.panel{
	background:white;
	border-radius:12px;
	padding:20px;
	box-shadow:0 2px 10px rgba(0,0,0,.08);
	min-height:180px;
}

.panel h2{
	margin-bottom:15px;
	font-size:18px;
}

.empty{
	display:flex;
	align-items:center;
	justify-content:center;
	height:120px;
	color:#888;
	border:2px dashed #ddd;
	border-radius:10px;
}

.success{
	color:#16a34a;
	font-weight:600;
	font-size:16px;
}

.warning{
	color:#dc2626;
	font-weight:600;
	font-size:16px;
}

@media(max-width:900px){

.dashboard-row{
	grid-template-columns:1fr;
}

}

</style>