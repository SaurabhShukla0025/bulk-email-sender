import api from "./client";
import type { SMTPConfig } from "$lib/types/smtp";

export const smtpAPI = {

    async getConfigs(){

        const res = await api.get("/config/smtp");

        return res.data;
    },

    async create(config:SMTPConfig){

        const res = await api.post("/config/smtp",config);

        return res.data;
    },

    async update(id:string,config:SMTPConfig){

        const res = await api.put(`/config/smtp/${id}`,config);

        return res.data;
    },

    async delete(id:string){

        const res = await api.delete(`/config/smtp/${id}`);

        return res.data;
    },

    async test(config:SMTPConfig){

        const res=await api.post("/config/smtp/test",config);

        return res.data;
    },

    getAll() {
		return api.get("/config/smtp").then(res => res.data);
	}

}