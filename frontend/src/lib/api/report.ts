import api from "./client";

export const reportAPI = {
	getAll() {
		return api.get("/report").then(res => res.data);
	},

	exportCSV() {
		window.open("http://localhost:3000/report/export/csv", "_blank");
	},

	exportJSON() {
		window.open("http://localhost:3000/report/export/json", "_blank");
	},

	clear() {
	return api.delete("/report/clear").then(res => res.data);
}
};