import { get } from "../axios/api/BaseUrl"

export const customer = {
    list: {
      key: "list",
      call: (page, search, is_export = 0) => {
        return get(`/customers?page=${page}&search=${search}&is_export=${is_export}`)
      }
    },
    details:{
      key: "details",
      call: (page, id) => {
        return get(`/customer/licenses/${id}/?page=${page}`)
      }
    },
  }
  