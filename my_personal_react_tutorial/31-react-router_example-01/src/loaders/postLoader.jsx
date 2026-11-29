import postStore from "../store/postStore";

function myPostLoader({params}){
  const userId = params?.userId || null;
  if(!userId){
    return [];
  }
  const myPosts = postStore.getPostDataByUserId(userId);
  return myPosts;
}

function fetchPostByTitle({params}){
  const postTitle = params?.postTitle || null;
  if(!postTitle){
    return {};
  }
  return postStore.getPostDataByTitle(postTitle);
}

export { fetchPostByTitle, myPostLoader };
