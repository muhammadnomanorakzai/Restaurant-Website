import { useReducer, useEffect, createContext } from "react";

export const types = {
  REGISTER: "REGISTER",
  LOGIN: "LOGIN",
  LOGOUT: "LOGOUT",
};

const initailValue = {
  users: JSON.parse(localStorage.getItem("users")) || [],
  currentUser: JSON.parse(localStorage.getItem("currentUser")) || null,
  IsAuthenticated: !!JSON.parse(localStorage.getItem("currentUser")),
};

const reducer = (state, action) => {
  switch (action.type) {
    case types.REGISTER:
      const newStateRegister = {
        ...state,
        users: [...state.users, action.payload],
        currentUser: action.payload,
        IsAuthenticated: true,
      };
      localStorage.setItem("currentUser", JSON.stringify(action.payload));
      return newStateRegister;

    case types.LOGIN:
      const newStateLogin = {
        ...state,
        currentUser: action.payload,
        IsAuthenticated: true,
      };
      localStorage.setItem("currentUser", JSON.stringify(action.payload));
      return newStateLogin;

    case types.LOGOUT:
      const newStateLogout = {
        ...state,
        currentUser: null,
        IsAuthenticated: false,
      };
      localStorage.removeItem("currentUser");
      return newStateLogout;

    default:
      return state;
  }
};

export const AuthContext = createContext();

function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initailValue);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(state.users));
  }, [state.users]);

  return (
    <AuthContext.Provider value={{ state, dispatch }}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;
