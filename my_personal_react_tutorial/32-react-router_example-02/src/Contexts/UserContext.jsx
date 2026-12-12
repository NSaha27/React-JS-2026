import { createContext, useState } from "react";

const UserContext = createContext();

function setUserId(users){
  const randId = Math.floor(Math.random() * 10000);
  const IdFound = users.find(user => user.Id === randId);
  if(IdFound){
    return setUserId(users);
  }
  return randId;
}

function UserContextProvider({children}){
  const [users, setUsers] = useState([]);

  const addUser = (userData) => {
    const userFound = users.find(user => user.phone === userData.phone || user.email === userData.email);
    if(userFound){
      throw new Error("*user already registered!");
    }
    const userId = setUserId(users);
    const newUser = {...userData, Id: userId.toString()};
    setUsers(prev => {
      prev.push(newUser);
      return prev;
    });
    return userId;
  }
  const findUser = (Id) => {
    const userFound = users.find(user => user.Id === Id);
    if(!userFound){
      throw new Error("*no such user found!");
    }
    return userFound;
  }
  const editUser = (newUserData) => {
    const userFoundAt = users.findIndex(user => user.Id === newUserData.Id);
    if(userFoundAt === -1){
      throw new Error("*no such user exists!");
    }
    const newUserList = [...users];
    newUserList.splice(userFoundAt, 1, newUserData);
    setUsers(newUserList);
    return true;
  }
  const deleteUser = ({Id}) => {
    const userFoundAt = users.findIndex(user => user.Id === Id);
    if(userFoundAt === -1){
      throw new Error("*no such user exists!");
    }
    const updatedUserList = [...users];
    updatedUserList.splice(userFoundAt, 1);
    setUsers(updatedUserList);
    return true;
  }

  return <UserContext.Provider value={{addUser, findUser, editUser, deleteUser}}>
    {children}
  </UserContext.Provider>
}

export { UserContext, UserContextProvider };
