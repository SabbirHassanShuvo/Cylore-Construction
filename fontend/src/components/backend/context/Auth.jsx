import { createContext, useState } from "react";

export const AuthContext = createContext({
    user: null,
    login: () => { },
    logout: () => { },
});

export const AuthProvider = ({ children }) => {
    const storedUserInfo = localStorage.getItem("userInfo");
    const [user, setUser] = useState(storedUserInfo ? JSON.parse(storedUserInfo) : null);

    const login = (user) => {
        localStorage.setItem("userInfo", JSON.stringify(user));
        setUser(user);
    };

    const logout = () => {
        localStorage.removeItem("userInfo");
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
