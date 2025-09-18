import { admin } from "./admin";
import { customer } from "./customerlist";
import { licensekey } from "./license";
import { licensedetails } from "./licensekeyDetails";
import { auth } from "./login";
import { plan } from "./planidlist";
import { forget } from "./resetandforget";
export const services ={
    auth,
    forget,
    customer,
    licensekey,
    plan,
    admin,
    licensedetails,
}