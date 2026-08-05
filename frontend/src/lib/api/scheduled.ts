import api from "./client";

export const scheduledAPI = {

	getJobs() {
		return api.get("/scheduled-jobs")
			.then(res => res.data);
	},

	cancel(id: string) {
		return api.delete(`/scheduled-jobs/${id}`)
			.then(res => res.data);
	}

};