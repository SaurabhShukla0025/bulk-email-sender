<script lang="ts">
	import { onMount } from "svelte";
	import { browser } from "$app/environment";
    import Papa from "papaparse";
    import RecipientTable from "./RecipientTable.svelte";
    import { smtpAPI } from "$lib/api/smtp";
    import { emailAPI } from "$lib/api/email";
	import { toast } from "svelte-sonner";




    let recipientCount = 0;
    let estimatedTime = 0;


	let subject = "";

	let editor: HTMLDivElement;

	

	let csvFile: File | null = null;
	let attachment: File | null = null;

    let recipients: any[] = [];

    let smtpConfigs: any[] = [];
    let selectedSMTP = "";

	let quill: any;


    
     let sending = false;
     let message = "";
     let success = false;
     let showPreview = false;

	 let progress = 0;
    let sentCount = 0;
     let totalCount = 0;
     let progressTimer: any = null;
     let scheduleEmail = false;
      let scheduledTime = "";

      let useBatch = false;

let batchSize = 20;

let batchDelay = 60;

let emailDelay = 45;


    function togglePreview() {
	showPreview = !showPreview;
     }




onMount(async () => {
	if (!browser) return;

	const Quill = (await import("quill")).default;

	await import("quill/dist/quill.snow.css");

	quill = new Quill(editor, {
		theme: "snow",
		placeholder: "Write your email...",
		modules: {
			toolbar: [
				["bold", "italic", "underline"],
				[{ header: [1, 2, false] }],
				[{ list: "ordered" }, { list: "bullet" }],
				["link"],
				["clean"]
			]
		}
	});


    









    const response = await smtpAPI.getAll();

    smtpConfigs = response.userConfigs;

      if (smtpConfigs.length > 0) {
	selectedSMTP = smtpConfigs[0].id;
     }


    });




   function csvChanged(event: Event) {
	const input = event.target as HTMLInputElement;

	const file = input.files?.[0];

	if (!file) return;

	csvFile = file;

	Papa.parse(file, {
		header: true,
		skipEmptyLines: true,

		complete(results) {
			recipients = results.data as any[];

			totalCount = recipients.length;

            recipientCount = recipients.length;

          // Estimate 20 seconds per email (same as backend default)
             estimatedTime = recipientCount * 20;

			console.log(recipients);
		}
	});
}

	

	function attachmentChanged(e: Event) {
		const input = e.target as HTMLInputElement;
		attachment = input.files?.[0] ?? null;
	}

	

async function send() {
	if (!csvFile) {
		toast.error("Please upload Excel file");
		return;
	}

	if (!quill) {
		toast.error("Editor not loaded");
		return;
	}

	sending = true;

	progress = 0;
sentCount = 0;

clearInterval(progressTimer);

progressTimer = setInterval(() => {

	if (sentCount < totalCount) {

		sentCount++;

		progress = Math.round(
			(sentCount / totalCount) * 100
		);

	}

},1000);





	message = "";
	success = false;

    
    const html = quill.root.innerHTML;

    if (html === "<p><br></p>") {
	     toast.error("Email body cannot be empty");
	return;
}




	const formData = new FormData();

	formData.append("configId", selectedSMTP);
	formData.append("subject", subject);

	// Backend expects htmlContent
	formData.append("htmlContent", quill.root.innerHTML);

	// Backend expects excelFile
	formData.append("excelFile", csvFile);

    if (useBatch) {

	formData.append("useBatch", "on");

	formData.append(
		"batchSize",
		batchSize.toString()
	);

	formData.append(
		"batchDelay",
		batchDelay.toString()
	);

	formData.append(
		"emailDelay",
		emailDelay.toString()
	);

}



      if (scheduleEmail) {

	const utcTime = new Date(scheduledTime).toISOString();

	formData.append("scheduleEmail", "on");

	formData.append("scheduledTime", utcTime);

    }



	if (attachment) {
		formData.append("attachment", attachment);
	}

	try {
		const res = await emailAPI.send(formData);

		
		 success = true;
         message = res.message;

         toast.success(res.message);

		console.log(res);
	} catch (err: any) {
		;

		success = false;

       message =
	     err.response?.data?.message ??
	     "Failed to send emails";

        toast.error(message);

		console.error(err);
	} finally {
		clearInterval(progressTimer);

progress = 100;

sentCount = totalCount;

sending = false;
	}
}


 






</script>





<div class="card">

	<h2>Compose Email</h2>

<label>SMTP Configuration</label>

<select bind:value={selectedSMTP}>

	{#each smtpConfigs as smtp}

		<option value={smtp.id}>
			{smtp.name} ({smtp.user})
		</option>

	{/each}

</select>

<div class="summary">
	<h3>Campaign Summary</h3>

	<p>
		<strong>SMTP:</strong>
		{smtpConfigs.find(x => x.id === selectedSMTP)?.name ?? "Not Selected"}
	</p>

	<p>
		<strong>Recipients:</strong>
		{recipientCount}
	</p>

	<p>
		<strong>Estimated Time:</strong>
		{estimatedTime} seconds
	</p>

	<p>
		<strong>Attachment:</strong>
		{attachment ? attachment.name : "No Attachment"}
	</p>
</div>









	<input
		bind:value={subject}
		placeholder="Email Subject"
	/>

	
        <label>Email Body</label>

<div bind:this={editor}></div>



{#if showPreview}
	<div class="preview">
		<h3>Email Preview</h3>

		<p>
			<strong>Subject:</strong>
			{subject}
		</p>

		<hr />

		<div class="preview-body">
			{@html quill ? quill.root.innerHTML : ""}
		</div>
	</div>
{/if}

<label>Recipients Excel</label>




	<input
		type="file"
		accept=".xlsx,.xls"
		onchange={csvChanged}
	/>

    <RecipientTable {recipients} />

	<label>Attachment</label>

	<input
		type="file"
		onchange={attachmentChanged}
	/>

     
     <hr />

<label>
	<input
		type="checkbox"
		bind:checked={scheduleEmail}
	/>

	Schedule this email
</label>

<hr />

<label>
	<input
		type="checkbox"
		bind:checked={useBatch}
	/>

	Enable Batch Sending
</label>

{#if useBatch}

	<label>Batch Size</label>

	<input
		type="number"
		min="1"
		bind:value={batchSize}
	/>

	<label>Delay Between Batches (minutes)</label>

	<input
		type="number"
		min="1"
		bind:value={batchDelay}
	/>

	<label>Delay Between Emails (seconds)</label>

	<input
		type="number"
		min="1"
		bind:value={emailDelay}
	/>

{/if}






{#if scheduleEmail}

	<input
		type="datetime-local"
		bind:value={scheduledTime}
	/>

{/if}







<button
	type="button"
	class="secondary"
	onclick={togglePreview}
>
	{showPreview ? "Hide Preview" : "Preview Email"}
</button>





<button onclick={send} disabled={sending}>

  {#if sending || progress === 100}

<div class="progress-card">

	<div class="progress-header">

		<h3>Email Progress</h3>

		<span>{progress}%</span>

	</div>

	<div class="progress-bar">

		<div
			class="progress-fill"
			style="width:{progress}%"
		></div>

	</div>

	<div class="progress-stats">

		<div>

			<h4>{sentCount}</h4>

			<p>Sent</p>

		</div>

		<div>

			<h4>{Math.max(totalCount-sentCount,0)}</h4>

			<p>Remaining</p>

		</div>

		<div>

			<h4>{totalCount}</h4>

			<p>Total</p>

		</div>

	</div>

</div>

{/if}
	{sending ? "Sending..." : "Send Email"}
</button>


{#if showPreview}
	<div class="preview">
		<h3>Email Preview</h3>

		<p>
			<strong>Subject:</strong>
			{subject}
		</p>

		<hr />

		<div class="preview-body">
			{@html quill ? quill.root.innerHTML : ""}
		</div>
	</div>
{/if}






{#if message}
	<p class:success class:error={!success}>
		{message}
	</p>
{/if}



</div>

<style>

.card{
	background:white;
	padding:30px;
	border-radius:10px;
	display:flex;
	flex-direction:column;
	gap:20px;
}

input{
	padding:12px;
	border:1px solid #ddd;
	border-radius:8px;
}

button{
	padding:12px;
	background:#2563eb;
	color:white;
	border:none;
	border-radius:8px;
	cursor:pointer;
}

:global(.ql-container){
	min-height:250px;
}

select {
	padding: 12px;
	border-radius: 8px;
	border: 1px solid #ddd;
}

.success {
	color: green;
	font-weight: bold;
	margin-top: 15px;
}

.error {
	color: red;
	font-weight: bold;
	margin-top: 15px;
}


.actions{
	margin-top:15px;
}

.secondary{
	background:#6b7280;
}

.secondary:hover{
	background:#4b5563;
}

.preview{
	margin-top:20px;
	padding:20px;
	background:#fafafa;
	border:1px solid #ddd;
	border-radius:10px;
}

.preview-body{
	padding-top:15px;
	min-height:120px;
}


.summary{
	padding:18px;
	background:#f8fafc;
	border:1px solid #ddd;
	border-radius:10px;
	display:flex;
	flex-direction:column;
	gap:8px;
}


.secondary {
	background: #6b7280;
}

.secondary:hover {
	background: #4b5563;
}

.preview {
	margin-top: 20px;
	padding: 20px;
	border: 1px solid #ddd;
	border-radius: 10px;
	background: #fafafa;
}

.preview-body {
	margin-top: 15px;
}



hr{
	border:none;
	border-top:1px solid #ddd;
	margin:10px 0;
}

input[type="datetime-local"]{
	padding:12px;
	border:1px solid #ddd;
	border-radius:8px;
}

label{
	font-weight:600;
}

input[type="number"]{
	padding:12px;
	border-radius:8px;
	border:1px solid #ddd;
}

.progress-card{

	margin-top:25px;

	padding:20px;

	border-radius:12px;

	background:#fff;

	border:1px solid #ddd;

}

.progress-header{

	display:flex;

	justify-content:space-between;

	margin-bottom:15px;

	font-weight:600;

}

.progress-bar{

	height:14px;

	background:#e5e7eb;

	border-radius:999px;

	overflow:hidden;

}

.progress-fill{

	height:100%;

	background:#2563eb;

	transition:.4s;

}

.progress-stats{

	display:flex;

	justify-content:space-around;

	margin-top:20px;

	text-align:center;

}

.progress-stats h4{

	font-size:24px;

	margin:0;

	color:#2563eb;

}

.progress-stats p{

	margin-top:5px;

	color:#666;

}


</style>