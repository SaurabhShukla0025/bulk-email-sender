import api from "./client";

export const sendAPI = {

	send(data: any) {
		return api.post("/send", data).then(res => res.data);
	},

	getScheduledJobs() {
		return api.get("/scheduled-jobs").then(res => res.data);
	},

	cancelScheduledJob(id: string) {
		return api.delete(`/scheduled-jobs/${id}`).then(res => res.data);
	},

	getReports() {
		return api.get("/report").then(res => res.data);
	},

	clearReports() {
		return api.delete("/report/clear").then(res => res.data);
	},

	exportCSV() {
		window.open("http://localhost:3000/report/export/csv");
	},

	exportJSON() {
		window.open("http://localhost:3000/report/export/json");
	}

};