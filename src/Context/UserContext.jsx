import { createContext, useState } from "react";

export let UserContext = createContext();
export default function UserContextProvider({ children }) {
  let [userLogin, setUserLogin] = useState();
  let [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <>
      <UserContext.Provider
        value={{ userLogin, token, setToken, setUserLogin }}
      >
        {children}
      </UserContext.Provider>
    </>
  );
}
