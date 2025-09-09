export const getToken = () => localStorage.getItem("auth_token") || "";
export const setToken = (t) => {
  if (t) localStorage.setItem("auth_token", t);
  else localStorage.removeItem("auth_token");
  window.dispatchEvent(new Event("auth_token_change"));
};
