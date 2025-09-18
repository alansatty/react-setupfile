import { post } from "../axios/api/BaseUrl";
export const auth ={
    login:{
        key:"login",
        call:(payload)=>{
            return post("/login",payload)
        }
    },
}

