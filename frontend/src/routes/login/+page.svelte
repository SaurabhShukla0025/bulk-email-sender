<script lang="ts">
	import { authApi } from "$lib/api/auth";
	import { goto } from "$app/navigation";
	import { user } from "$lib/stores/auth";

	let email = $state("");
	let password = $state("");
	let loading = $state(false);
	let error = $state("");

	async function login() {
		loading = true;
		error = "";

		try {
			const res = await authApi.login({
				email,
				password
			});

			if (res.data.success) {
				user.set(res.data.user);
				goto("/dashboard");
			}
		} catch (err: any) {
			error = err.response?.data?.message || "Login Failed";
		}

		loading = false;
	}
</script>

<svelte:head>
	<title>Login | Bulk Email Sender</title>
</svelte:head>

<div class="page">

	<div class="left">

		<div class="brand">

			<div class="logo">

	<div class="logo-circle">
		📧
	</div>

</div>

			<h1>Bulk Email Sender</h1>

			<p>
				Send personalized bulk emails using your own SMTP
				server with scheduling, reports and tracking.
			</p>

			<ul>

				<li>✔ Bulk Email Campaigns</li>

				<li>✔ SMTP Configuration</li>

				<li>✔ Email Scheduling</li>

				<li>✔ Delivery Reports</li>

			</ul>

		</div>

	</div>

	<div class="right">

		<div class="login-card">

			<h2>Welcome Back</h2>

			<p class="subtitle">
				Sign in to continue
			</p>

			<input
				type="email"
				bind:value={email}
				placeholder="Email Address"
			/>

			<input
				type="password"
				bind:value={password}
				placeholder="Password"
			/>

			{#if error}
				<div class="error">
					{error}
				</div>
			{/if}

			<button
				on:click={login}
				disabled={loading}
			>
				{loading ? "Logging in..." : "Login"}
			</button>

			<p class="register">
				Don't have an account?

				<a href="/register">
					Create Account
				</a>
			</p>

		</div>

	</div>

</div>

<style>

:global(body){
	margin:0;
	font-family:Inter,Arial,sans-serif;
	background:linear-gradient(
		135deg,
		#4f46e5 0%,
		#2563eb 30%,
		#06b6d4 70%,
		#14b8a6 100%
	);
	background-size:300% 300%;
	animation:bgMove 12s ease infinite;
}

@keyframes bgMove{

	0%{
		background-position:0% 50%;
	}

	50%{
		background-position:100% 50%;
	}

	100%{
		background-position:0% 50%;
	}

}

.page{
	min-height:100vh;
	display:grid;
	grid-template-columns:1fr 1fr;
}


.left{
	background:rgba(255,255,255,.08);
	backdrop-filter:blur(25px);
	color:white;
	display:flex;
	align-items:center;
	justify-content:center;
	padding:60px;
	position:relative;
	overflow:hidden;
}

.left::before{
	content:"";
	position:absolute;
	width:320px;
	height:320px;
	background:#60a5fa;
	border-radius:50%;
	top:-80px;
	right:-80px;
	filter:blur(90px);
	opacity:.5;
}

.left::after{
	content:"";
	position:absolute;
	width:260px;
	height:260px;
	background:#34d399;
	border-radius:50%;
	bottom:-80px;
	left:-80px;
	filter:blur(90px);
	opacity:.45;
}


.brand{
	max-width:480px;
}

.logo{
	font-size:70px;
	margin-bottom:20px;
}

.brand h1{
	font-size:48px;
	font-weight:800;
	margin-bottom:15px;
	line-height:1.2;
}

.brand p{
	line-height:1.7;
	font-size:18px;
	opacity:.95;
}

.brand ul{
	margin-top:35px;
	padding-left:20px;
	line-height:2;
	font-size:17px;
}

.right{
	display:flex;
	align-items:center;
	justify-content:center;
	padding:40px;
}


.login-card{
	width:100%;
	max-width:430px;
	padding:45px;
	border-radius:25px;
	background:rgba(255,255,255,.92);
	backdrop-filter:blur(18px);
	box-shadow:
		0 20px 60px rgba(0,0,0,.15),
		0 0 25px rgba(37,99,235,.15);
	animation:slideUp .7s ease;
}

@keyframes slideUp{

	from{
		transform:translateY(50px);
		opacity:0;
	}

	to{
		transform:translateY(0);
		opacity:1;
	}

}



.login-card h2{
	margin:0;
	font-size:34px;
}

.subtitle{
	color:#777;
	margin:10px 0 30px;
}


input{
	width:100%;
	box-sizing:border-box;
	padding:16px;
	margin-bottom:18px;
	border:none;
	border-radius:14px;
	font-size:15px;
	background:#f8fafc;
	transition:.3s;
}

input:focus{
	background:white;
	transform:scale(1.02);
	outline:none;
	box-shadow:
		0 0 0 4px rgba(59,130,246,.2),
		0 10px 30px rgba(59,130,246,.15);
}




input:focus{
	outline:none;
	border-color:#2563eb;
	box-shadow:0 0 0 4px rgba(37,99,235,.15);
}


button{
	width:100%;
	padding:16px;
	border:none;
	border-radius:14px;
	font-size:17px;
	font-weight:700;
	cursor:pointer;
	color:white;
	background:linear-gradient(
		90deg,
		#2563eb,
		#7c3aed,
		#ec4899
	);
	background-size:250%;
	transition:.35s;
}

button:hover:not(:disabled){

	background-position:right;
	transform:translateY(-4px);

	box-shadow:0 15px 35px rgba(124,58,237,.35);

}


button:hover:not(:disabled){
	background:#1d4ed8;
	transform:translateY(-2px);
}

button:disabled{
	opacity:.7;
	cursor:not-allowed;
}

.error{
	background:#fee2e2;
	color:#b91c1c;
	padding:12px;
	border-radius:8px;
	margin-bottom:20px;
}

.register{
	text-align:center;
	margin-top:25px;
	color:#666;
}

.register a{
	text-decoration:none;
	color:#2563eb;
	font-weight:600;
}

.register a:hover{
	text-decoration:underline;
}

@media (max-width:900px){

.page{
	grid-template-columns:1fr;
}

.left{
	display:none;
}

.right{
	padding:25px;
}

.login-card{
	padding:35px 25px;
}

.logo{
	margin-bottom:30px;
}

.logo-circle{
	width:110px;
	height:110px;
	border-radius:50%;
	background:white;
	color:#2563eb;
	display:flex;
	align-items:center;
	justify-content:center;
	font-size:60px;
	box-shadow:0 15px 35px rgba(0,0,0,.2);
	animation:float 4s ease-in-out infinite;
}

@keyframes float{

	0%,100%{
		transform:translateY(0);
	}

	50%{
		transform:translateY(-12px);
	}

}



}

</style>