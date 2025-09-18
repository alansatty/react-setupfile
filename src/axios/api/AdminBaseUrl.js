import axios from "axios";

const createAxios = (baseURL, contentType) => {
  const instance = axios.create({
    baseURL: baseURL,
    headers: {
      Accept: "application/json",
      "Content-Type": contentType,
    },
  });

  instance.interceptors.request.use((config) => {
    const token = localStorage.getItem("userToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (res) => res,
    (err) => {
      if (err.response?.status === 401) {
        localStorage.removeItem("userToken");
      }
      return Promise.reject(err);
    }
  );

  return instance;
};

// 🔹 Admin API 
export const httpAdmin = createAxios(import.meta.env.VITE_ADMIN_BASE_URL, "application/json");
export const httpAdminForm = createAxios(import.meta.env.VITE_ADMIN_BASE_URL, "multipart/form-data");

const { get: getAdmin, post: postAdmin, put: putAdmin, delete: destroyAdmin, patch: patchAdmin } = httpAdmin;
const { post: postAdminForm, put: putAdminForm, delete: destroyAdminForm, patch: patchAdminForm } = httpAdminForm;

export {
  getAdmin,
  postAdmin,
  putAdmin,
  destroyAdmin,
  patchAdmin,

  // 🔹 form-data admin API
  postAdminForm,
  putAdminForm,
  destroyAdminForm,
  patchAdminForm,
};