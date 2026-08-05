<script lang="ts">
	import Sidebar from "$lib/components/Sidebar.svelte";
	import Navbar from "$lib/components/Navbar.svelte";
	import { Toaster } from "svelte-sonner";
</script>

<Toaster
	position="top-right"
	richColors
	closeButton
/>

<div class="layout">

	<Sidebar />

	<div class="content">

		<Navbar />

		<main>
			<slot />
		</main>

	</div>

</div>

<style>

.layout{
	display:flex;
	height:100vh;
	background:#f4f7fb;
}

.content{
	flex:1;
	display:flex;
	flex-direction:column;
}

main{
	padding:25px;
	overflow:auto;
}

</style>