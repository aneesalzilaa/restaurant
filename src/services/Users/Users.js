import { App_API } from "../API_URL";

// تسجيل مستخدم جديد
export const registerUser = async (userData) => {
  const res = await App_API.post("/api/auth/register", userData);
  return res.data;
};

// تسجيل الدخول
export const loginUser = async (email, password) => {
  const res = await App_API.post("/api/auth/login", { email, password });
  return res.data;
};

// التحقق من كود التفعيل
export const verifyUserCode = async ({ email, code }) => {
  const res = await App_API.post("/api/auth/verify", { email, code });
  return res.data;
};

// إرسال كود إعادة تعيين كلمة السر
export const sendResetCode = async (email) => {
  const res = await App_API.post("/api/auth/forgot-password", { email });
  return res.data;
};

// تعيين كلمة السر الجديدة بعد التحقق من الكود
export const setNewPassword = async ({ email, code, newPassword }) => {
  const res = await App_API.post("/api/auth/reset-password", { email, code, newPassword });
  return res.data;
};
