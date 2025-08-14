import { createContext, useState, useEffect } from "react";

export const userContext = createContext();

export function UserProfile({ children }) {
  const [userdata, setuserdata] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("userdata");
    if (savedUser) {
      setuserdata(JSON.parse(savedUser)); 
    }
  }, []);

  return (
    <userContext.Provider value={{ userdata, setuserdata }}>
      {children}
    </userContext.Provider>
  );
}
