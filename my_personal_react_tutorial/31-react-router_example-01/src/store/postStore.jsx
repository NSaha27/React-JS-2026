let posts = [];

const postStore = {
  getPostData: () => {
    return posts;
  },
  getPostDataByUserId: (userId) => {
    const postsFound = posts.filter(post => post.userId === userId);
    return postsFound;
  },
  getPostDataByTitle: (title) => {
    const postFound = posts.find(post => post.title.toLowerCase() === title.toLowerCase());
    if(!postFound){
      return {};
    }else {
      return postFound;
    }
  },
  createPost: (data) => {
    const postFound = posts.find(post => post.title.toLowerCase() === data.title.toLowerCase());
    if(!postFound){
      posts = [...posts, data];
      return true;
    }
    return false;
  },
  editPost: (data) => {
    const postFoundAt = posts.findIndex(post => post.title.toLowerCase() === data.title.toLowerCase());
    if(postFoundAt === -1){
      return false;
    }
    const updatedPosts = [...posts];
    updatedPosts.splice(postFoundAt, 1, data);
    posts = updatedPosts;
    return true;
  },
  deletePost: (title) => {
    const postFoundAt = posts.findIndex(post => post.title.toLowerCase() === title.toLowerCase());
    if(postFoundAt === -1){
      return false;
    }
    const updatedPosts = [...posts];
    updatedPosts.splice(postFoundAt, 1);
    posts = updatedPosts;
    return true;
  }
};

export default postStore;