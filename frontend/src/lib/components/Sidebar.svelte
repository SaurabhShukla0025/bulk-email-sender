<script lang="ts">
	import { goto } from "$app/navigation";

	const menus = [
	{ name: "Dashboard", path: "/dashboard" },
	{ name: "Send Email", path: "/send" },
	{ name: "Reports", path: "/reports" },
	{ name: "Scheduled", path: "/scheduled" },
	{ name: "SMTP Settings", path: "/settings" }
];

	function logout() {
		goto("/login");
	}
</script>

<aside class="sidebar">

	<h2>Bulk Email</h2>

	{#each menus as menu}
		<button
			onclick={() => goto(menu.path)}
		>
			{menu.name}
		</button>
	{/each}

	<button
		class="logout"
		onclick={logout}
	>
		Logout
	</button>

</aside>

<style>
.sidebar{
	width:250px;
	height:100vh;
	background:#1e293b;
	color:white;
	padding:20px;
}

button{
	width:100%;
	padding:12px;
	margin-top:10px;
	border:none;
	border-radius:6px;
	cursor:pointer;
	background:#334155;
	color:white;
}

.logout{
	background:#ef4444;
	margin-top:30px;
}
</style>