import { postAdminForm } from "../axios/api/AdminBaseUrl";

export const forget = {
  forgetpassword: {
    key: "forgetpassword",
    call: (payload) => {
      return postAdminForm("/forget_password/platform/ways/", payload);
    },
  },
  resetpassword: {
    key: "resetpassword",
    call: (payload) => {
      return postAdminForm("/member_platform_password_verification/", payload);
    },
  },
};
