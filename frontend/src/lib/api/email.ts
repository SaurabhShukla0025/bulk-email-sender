import api from "./client";

export const emailAPI = {
	send(formData: FormData) {
		return api.post("/send", formData, {
			headers: {
				"Content-Type": "multipart/form-data"
			}
		}).then(res => res.data);
	}
};