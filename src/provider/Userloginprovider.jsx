
import { useContext, createContext, useState } from "react";


const AuthContext = createContext();

const Userloginprovider = ({ children }) => {

  const [user, SetUserValues] = useState(() => {
    const loginToken = localStorage.getItem("userToken");
    return loginToken ? loginToken : null;
  });

 const [userDetails,setUserDetails] = useState( () => {
  const savedUser = localStorage.getItem("userInfo");
  return savedUser ? JSON.parse(savedUser) : null;
 })
  const login = async (res) => {
    try {
      if (res?.data?.access_token) {
        localStorage.setItem("userToken", res.data.access_token);
        SetUserValues(res.data.access_token);
// user info 
    localStorage.setItem("userInfo", JSON.stringify(res.data.token_items));
    setUserDetails(res.data.token_items)
      }
      return res;
    } catch (error) {
      console.error("Login Failed ❌:", error);
      throw error;
    }
  };

  const logOut = () => {
    SetUserValues(null);
    localStorage.removeItem("userToken");
    localStorage.removeItem("userInfo");
    // 🔹 navigation ah handle panna frontend la Navigate use panna vendiyadhu
  };

  return (
    <AuthContext.Provider value={{ user,userDetails, login, logOut }}>
      {children}
    </AuthContext.Provider>
  );
};


export default Userloginprovider;
export const useAuth = () => useContext(AuthContext);
