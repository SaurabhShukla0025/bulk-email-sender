<script lang="ts">
	export let title = "";
	export let value = "";
	export let color = "#2563eb";
</script>

<div class="card">
	<h4>{title}</h4>
	<h2 style="color:{color}">{value}</h2>
</div>

<style>
.card{
	background:white;
	padding:20px;
	border-radius:12px;
	box-shadow:0 4px 10px rgba(0,0,0,.08);
}

h4{
	margin:0;
	color:#666;
	font-size:15px;
}

h2{
	margin-top:10px;
	font-size:32px;
}
</style>