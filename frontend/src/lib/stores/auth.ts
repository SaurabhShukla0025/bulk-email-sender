import { writable } from "svelte/store";
import type { User } from "$lib/types/auth";

export const user = writable<User | null>(null);

//export const isLoggedIn = writable(false); // 

export const loading = writable(true);