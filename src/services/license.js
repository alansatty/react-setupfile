import { get } from "../axios/api/BaseUrl"
import { plan } from "./planidlist"

export const licensekey = {
    license: {
      key: "license",
      call: (page, search, plan, is_export = 0) => {
        return get(`/licenses?page=${page}&search=${search}&plan_id=${plan}&is_export=${is_export}`)
      }
    },
  }
  


