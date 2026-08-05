<script lang="ts">
	import { authApi } from "$lib/api/auth";
	import { goto } from "$app/navigation";

	let name = "";
	let email = "";
	let password = "";
	let confirmPassword = "";

	let loading = false;
	let error = "";

	async function register() {

		error = "";

		if (!name || !email || !password) {
			error = "Please fill all fields.";
			return;
		}

		if (password !== confirmPassword) {
			error = "Passwords do not match.";
			return;
		}

		loading = true;

		try {

			const res = await authApi.register({
				name,
				email,
				password
			});

			if (res.data.success) {
				alert("Account created successfully!");
				goto("/dashboard");
			}

		} catch (err: any) {

			error =
				err.response?.data?.message ||
				"Registration failed";

		}

		loading = false;
	}
</script>

<svelte:head>
	<title>Register | Bulk Email Sender</title>
</svelte:head>

<div class="page">

	<div class="left">

		<div class="brand">

			<div class="logo">🚀</div>

			<h1>Bulk Email Sender</h1>

			<p>
				Create your account and start sending
				personalized email campaigns in minutes.
			</p>

			<ul>
				<li>✔ Unlimited SMTP Accounts</li>
				<li>✔ Bulk Email Campaigns</li>
				<li>✔ Email Scheduling</li>
				<li>✔ Delivery Reports</li>
			</ul>

		</div>

	</div>

	<div class="right">

		<div class="register-card">

			<h2>Create Account</h2>

			<p class="subtitle">
				Start your email campaign today
			</p>

			<input
				placeholder="Full Name"
				bind:value={name}
			/>

			<input
				type="email"
				placeholder="Email"
				bind:value={email}
			/>

			<input
				type="password"
				placeholder="Password"
				bind:value={password}
			/>

			<input
				type="password"
				placeholder="Confirm Password"
				bind:value={confirmPassword}
			/>

			{#if error}
				<div class="error">
					{error}
				</div>
			{/if}

			<button
				on:click={register}
				disabled={loading}
			>
				{loading ? "Creating..." : "Create Account"}
			</button>

			<p class="login">

				Already have an account?

				<a href="/login">
					Login
				</a>

			</p>

		</div>

	</div>

</div>

<style>

:global(body){

	margin:0;
	font-family:Inter,Arial,sans-serif;
	background:#eef4ff;

}

.page{
    min-height:100vh;
    display:grid;
    grid-template-columns:1fr 1fr;

    background:linear-gradient(
        135deg,
        #2563eb,
        #7c3aed,
        #ec4899,
        #06b6d4
    );

    background-size:300% 300%;
    animation:bgMove 10s ease infinite;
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

.left{

	
	 display:flex;
    justify-content:center;
    align-items:center;

    color:white;

    padding:60px;

    background:transparent;
	background-size:300% 300%;
	animation:bg 8s ease infinite;

	display:flex;
	align-items:center;
	justify-content:center;
	padding:60px;

	color:white;

}

@keyframes bg{

	0%{background-position:left;}
	50%{background-position:right;}
	100%{background-position:left;}

}

.brand{

	max-width:450px;

}

.logo{

	font-size:75px;
	margin-bottom:20px;

}

.brand h1{

	font-size:44px;
	margin-bottom:15px;

}

.brand p{

	line-height:1.8;
	font-size:18px;

}

.brand ul{

	margin-top:30px;
	line-height:2;
	font-size:17px;

}

.right{

    display:flex;
    justify-content:center;
    align-items:center;

    padding:40px;

    background:rgba(255,255,255,.08);

    backdrop-filter:blur(18px);

}




.register-card{

	width:100%;
	max-width:430px;

	

	background:rgba(255,255,255,.92);

backdrop-filter:blur(20px);

border:1px solid rgba(255,255,255,.3);

box-shadow:0 20px 60px rgba(0,0,0,.2);


	padding:45px;

	border-radius:20px;

	box-shadow:0 20px 40px rgba(0,0,0,.12);

}

.register-card h2{

	margin:0;
	font-size:34px;

}

.subtitle{

	color:#666;
	margin:10px 0 30px;

}

input{

	width:100%;
	box-sizing:border-box;

	padding:15px;

	margin-bottom:18px;

	border-radius:10px;

	border:1px solid #ddd;

	font-size:15px;

}

input:focus{

	outline:none;
	border-color:#2563eb;
	box-shadow:0 0 0 4px rgba(37,99,235,.15);

}

button{

	width:100%;

	padding:15px;

	border:none;

	border-radius:10px;

	background:linear-gradient(135deg,#2563eb,#7c3aed);

	color:white;

	font-size:16px;

	font-weight:bold;

	cursor:pointer;

	transition:.3s;

}

button:hover{

	transform:translateY(-3px);

	box-shadow:0 15px 25px rgba(37,99,235,.3);

}

button:disabled{

	opacity:.7;

}

.error{

	background:#fee2e2;

	color:#dc2626;

	padding:12px;

	border-radius:8px;

	margin-bottom:20px;

}

.login{

	text-align:center;

	margin-top:25px;

}

.login a{

	text-decoration:none;

	color:#2563eb;

	font-weight:bold;

}

@media(max-width:900px){

	.page{

		grid-template-columns:1fr;

	}

	.left{

		display:none;

	}

	.right{

		padding:25px;

	}

	.register-card{

		padding:30px;

	}

}

</style>