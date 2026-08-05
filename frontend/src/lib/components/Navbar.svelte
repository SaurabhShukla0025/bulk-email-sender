<script lang="ts">
	let { username = "" } = $props();
</script>

<header class="navbar">
	<h2>Bulk Email Sender</h2>

	<div class="user">
		👤 {username}
	</div>
</header>

<style>
.navbar{
	display:flex;
	justify-content:space-between;
	align-items:center;
	padding:18px 25px;
	background:white;
	box-shadow:0 2px 8px rgba(0,0,0,.08);
}

.user{
	font-weight:600;
}
</style>