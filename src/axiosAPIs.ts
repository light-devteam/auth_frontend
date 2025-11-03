import axios from "axios";

import config from "./config";

export const authApi = axios.create({
  baseURL: config.AUTH_API_URL,
  withCredentials: true,
});

const apis = {
  auth: authApi,
};

export default function getApi(service: keyof typeof apis) {
  return apis[service];
}
