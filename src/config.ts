class Config {
  get AUTH_API_URL(): string {
    return (import.meta.env.VITE_AUTH_API_URL + "") || "https://127.0.0.1/auth";
  }

  get BOT_USERNAME(): string {
    return (import.meta.env.VITE_BOT_USERNAME + "") || "auth_bot";
  }
}

export default new Config()
