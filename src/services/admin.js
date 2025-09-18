import { get, patch, post } from "../axios/api/BaseUrl"

export const admin = {
    admincreate: {
      key: "admincreate",
      call: (payload) => {
        return post("/create/administrators/",payload)     
     }
    },

    adminlist: {
        key: "adminlist",
        call: (page, search) => {
          return get(`/administrators?page=${page}&search=${search}`)
        }
  },
  statusChange: {
    key: "statusChange",
    call: (id) => {
      return patch(`/disable/administrator/${id}/`)
    }
}
}

 




