import { getAdmin } from "../axios/api/AdminBaseUrl";

export const plan = {
  planid: {
    key: "planid",
    call: () => {
      return getAdmin("/subscription_list/");
    },
  },

};