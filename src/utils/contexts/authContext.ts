import { createContext, useContext } from "react";  
export const AuthContext:any = createContext({});
export const useAuth = () => {
  const context = useContext(AuthContext);
  
  if (!context) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  
  return context;
};