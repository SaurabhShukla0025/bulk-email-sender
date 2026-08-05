<script lang="ts">
	import SMTPForm from '$lib/components/SMTPForm.svelte';
	import { smtpAPI } from '$lib/api/smtp';

	let message = '';

	async function save(event: CustomEvent) {
		try {
			const res = await smtpAPI.create(event.detail);

			message = res.message;
		} catch (err: any) {
			message =
				err.response?.data?.message ??
				'Failed to save configuration';
		}
	}

	async function test(event: CustomEvent) {

         console.log("Button Clicked") ;
        
		try {
           
			const res = await smtpAPI.test(event.detail);

			message = res.message;

		} catch (err: any) {
			message =
				err.response?.data?.message ??
				'SMTP test failed';
		}
	}
</script>

<h1>SMTP Settings</h1>

<SMTPForm
	on:save={save}
	on:test={test}
/>

<p>{message}</p>