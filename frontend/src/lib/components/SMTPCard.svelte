<script lang="ts">

export let config:any;

</script>

<div class="card">

<h3>{config.name}</h3>

<p><b>Host:</b> {config.host}</p>

<p><b>User:</b> {config.user}</p>

<p><b>Port:</b> {config.port}</p>

{#if config.isDefault}

<span class="badge">

Default

</span>

{/if}

</div>

<style>

.card{

background:white;

padding:20px;

border-radius:12px;

box-shadow:0 4px 8px rgba(0,0,0,.1);

margin-bottom:20px;

}

.badge{

background:green;

color:white;

padding:5px 10px;

border-radius:20px;

}

</style>