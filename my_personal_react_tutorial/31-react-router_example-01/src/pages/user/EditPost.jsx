import {useContext, useState} from "react";
import {useLoaderData} from "react-router";

import {PostContext} from "../../PostContextProvider";

function EditPost({postTitle}){
  const {state, dispatch} = useContext(PostContext);
  const [formData, setFormData] = useState(() => {
    const postFound = state.posts.find(post => post.title.toLowerCase() === postTitle.toLowerCase());
    return postFound;
  });
  const postFetched = useLoaderData();

  const handleInputChange = (ev) => {
    const {name, value} = ev.target;
    setFormData({...formData, [name]: value});
  }
  const handleFormSubmit = (ev) => {
    ev.preventDefault();
    try{
      dispatch({type: "EDIT_POST", payload: formData});
      alert("Success: the post has been updated!");
      // redirect code
    }catch(err){
      alert("Unable to edit the post, error: " + err.message);
      return false;
    }
  }

  return (
    <div className="">
      <h1 className="">Edit a post</h1>
      <div className="">
        <p>Enter the following -</p>
        <div>
          <form action="" method="post" onSubmit={handleFormSubmit}>
            <div className="">
              <label htmlFor="title">Title</label>
              <br />
              <input
                type="text"
                name="title"
                id="title"
                placeholder="Enter post title"
                value={formData.title}
                onChange={handleInputChange}
              />
            </div>
            <div className="">
              <label htmlFor="description">Description</label>
              <br />
              <textarea
                name="description"
                id="description"
                cols="25"
                rows="8"
                placeholder="Enter post description"
                value={formData.description}
                onChange={handleInputChange}
              ></textarea>
            </div>
            <div className="">
              <label htmlFor="tags">Tags</label>
              <br />
              <input
                type="text"
                name="tags"
                id="tags"
                placeholder="Enter hash tags, seperate them with commas"
              />
            </div>
            <div className="">
              <label htmlFor="image">Image</label>
              <br />
              <input
                type="text"
                name="image"
                id="image"
                placeholder="Enter image file name"
                value={formData.image}
                onChange={handleInputChange}
              />
            </div>
            <div className="">
              <button type="submit">Edit</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditPost;