import {useContext} from "react";
import {useLoaderData} from "react-router";

import {PostContext} from "./PostContextProvider";

function MyPosts() {
  const {state, dispatch} = useContext(PostContext);
  const myPosts = useLoaderData();

  const handlePostDelete = (title) => {
    const option = confirm("Are you sure (y/n)?");
    if(option === "y" || option === "Y"){
      dispatch({type: "DELETE_POST", payload: title});
      alert("The selected post has been deleted!");
      return;
    }
  }

  return (
    <div className="">
      <h1 className="">My Posts</h1>
      <div className="">
        {state.posts.length === 0 ? (
          <h3 className="">No post is yet added!</h3>
        ) : (
          state.posts.map((post, index) => {
            <div className="" key={index}>
              <div className="">
                <img src={post.image} alt={post.title} />
              </div>
              <div className="">
                <h2 className="">{post.title}</h2>
                <p className="">{post.description}</p>
                <p className="">
                  {post.tags.map((tag, indx) => {
                    <span className="tags" key={indx}>
                      {tag}
                    </span>;
                  })}
                </p>
              </div>
              <div className="">
                <a href={`/my-posts/edit?title=${post.title}`} className="">Edit</a>
                <button className="" onClick={() => handlePostDelete(post.title)}>Delete</button>
              </div>
            </div>;
          })
        )}
      </div>
    </div>
  );
}

export default MyPosts;
