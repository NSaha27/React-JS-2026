import { createContext, useReducer } from "react";

const UserContext = createContext();

function reducer(state, action){
  switch(action.type){
    case "ADD_USER": {
      if (!(action.payload instanceof Object)) {
        alert("Invalid form data!");
        return;
      }
      const userFound = state.users.find(
        (user) => user.username === action.payload.username && user.phone === action.payload.phone,
      );
      if (userFound) {
        alert("You're already registered, please login!");
        return;
      }
      const newUserList = [...state.users];
      newUserList.push(action.payload);
      return {...state, users: newUserList};
    }
    case "UPDATE_USER": {
      if (!(action.payload instanceof Object)) {
        alert("Invalid form data!");
        return;
      }
      const userFound = state.users.find(
        (user) =>
          user.username === action.payload.username &&
          user.phone === action.payload.phone,
      );
      if (!userFound) {
        alert("No such user was found!");
        return;
      }
      const newUserList = state.users.map(usr => {
        if(usr.username === action.payload.username){
          return action.payload;
        }else{
          return usr;
        }
      });
      return {...state, users: newUserList};
    }
    case "DELETE_USER": {
      const userFound = state.users.find(
        (user) =>
          user.username === action.payload
      );
      if (!userFound) {
        alert("No such user was found!");
        return;
      }
      const newUserList = state.users.filter(
        (usr) => usr.username !== action.payload,
      );
      return {...state, users: newUserList};
    }
    default:
      return state;
  }
}

const initialState = {
  users: []
};

function UserContextProvider(children){
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <UserContext.Provider
      value={{
        users: state.users, dispatch: dispatch
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export {UserContext, UserContextProvider};