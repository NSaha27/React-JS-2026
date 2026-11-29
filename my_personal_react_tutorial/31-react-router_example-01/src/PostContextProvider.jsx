import { createContext, useReducer } from "react";

const PostContext = createContext();

const reducer = (curState, action) => {
  switch(action.type){
    case "CREATE_POST": {
      const postFound = curState.posts.find(post => post.title.toLowerCase() === action.payload.title.toLowerCase());
      if(postFound){
        throw new Error("A same post with this title is already created!");
      }
      const newPosts = [...curState.posts, action.payload];
      return {...curState, posts: newPosts};
    }
    case "EDIT_POST": {
      const postFoundAt = curState.posts.findIndex(post => post.title.toLowerCase() === action.payload.title.toLowerCase());
      if(postFoundAt === -1){
        throw new Error("No such post found!");
      }
      const updatedPosts = [...curState.posts];
      updatedPosts.splice(postFoundAt, 1, action.payload);
      return {...curState, posts: updatedPosts};
    }
    case "DELETE_POST": {
      const postFoundAt = curState.posts.findIndex(post => post.title.toLowerCase() === action.payload.title.toLowerCase());
      if(postFoundAt === -1){
        throw new Error("No such post found!");
      }
      const updatedPosts = [...curState.posts];
      updatedPosts.splice(postFoundAt, 1);
      return {...curState, posts: updatedPosts};
    }
    case "LIKE_A_POST": {
      const postFoundAt = curState.posts.findIndex(
        (post) =>
          post.title.toLowerCase() === action.payload.title.toLowerCase(),
      );
      if (postFoundAt === -1) {
        throw new Error("No such post found!");
      }
      const selectedPost = curState.posts[postFoundAt];
      if (action.payload !== "general-user") {
        if (selectedPost["unlikes"] > 0) {
          selectedPost["unlikes"] -= 1;
        }
      }
      selectedPost["likes"] += 1;
      const updatedPosts = [...curState.posts];
      updatedPosts.splice(postFoundAt, 1, selectedPost);
      return {...curState, posts: updatedPosts};
    }
    case "UNLIKE_A_POST": {
      const postFoundAt = curState.posts.findIndex(
        (post) =>
          post.title.toLowerCase() === action.payload.title.toLowerCase(),
      );
      if (postFoundAt === -1) {
        throw new Error("No such post found!");
      }
      const selectedPost = curState.posts[postFoundAt];
      if(action.payload !== "general-user"){
        if(selectedPost["likes"] > 0){
          selectedPost["likes"] -= 1;
        }
      }
      selectedPost["unlikes"] += 1;
      const updatedPosts = [...curState.posts];
      updatedPosts.splice(postFoundAt, 1, selectedPost);
      return { ...curState, posts: updatedPosts };
    }
    case "COMMENT_A_POST": {
      const postFoundAt = curState.posts.findIndex(
        (post) =>
          post.title.toLowerCase() === action.payload.title.toLowerCase(),
      );
      if (postFoundAt === -1) {
        throw new Error("No such post found!");
      }
      const selectedPost = curState.posts[postFoundAt];
      selectedPost["comments"].push(action.payload);
      const updatedPosts = [...curState.posts];
      updatedPosts.splice(postFoundAt, 1, selectedPost);
      return {...curState, posts: updatedPosts};
    }
    default: {
      return curState;
    }
  }
};
const initialState = {
  posts: []
};
const PostContextProvider = ({children}) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return <PostContext.Provider value={{state, dispatch}}>
    {children}
  </PostContext.Provider>
}

export { PostContext, PostContextProvider };
