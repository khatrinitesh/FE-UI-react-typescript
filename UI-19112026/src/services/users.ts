import type { User } from "../types/user";
import { api } from "./api";
export const getUsers = (signal?: AbortSignal) => api<User[]>("/users", { signal });
