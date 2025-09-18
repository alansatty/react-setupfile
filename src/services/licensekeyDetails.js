import { getAdmin } from "../axios/api/AdminBaseUrl";

export const licensedetails = {
    licensedetails: {
    key: "licensedetails",
    call: (id) => {
      return getAdmin(`/license/key/subscription/${id}/`);
    },
  },
};
