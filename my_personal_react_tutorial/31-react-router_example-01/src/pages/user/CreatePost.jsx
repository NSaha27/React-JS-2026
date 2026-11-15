import {useContext, useState} from "react";
import {PostContext} from "./PostContextProvider";

function CreatePost(){
  const {dispatch} = useContext(PostContext);
  const [formData, setFormData] = useState({title: "", description: "", image: ""});

  const handleInputChange = (ev) => {
    const {name, value} = ev.target;
    setFormData({...formData, [name]: value});
  }
  const handleFormSubmit = (ev) => {
    ev.preventDefault();
    try{
      dispatch({type: "CREATE_POST", payload: formData});
      alert("Success: the post has been created!");
      setFormData({title: "", description: "", image: ""});
    }catch(err){
      alert("Unable to create the post, error: " + err.message);
      return false;
    }
  }

  return <div className="">
    <h1 className="">Create a post</h1>
    <div className="">
      <p>Enter the following -</p>
      <div>
        <form action="" method="post" onSubmit={handleFormSubmit}>
          <div className=""><label htmlFor="title">Title</label><br /><input type="text" name="title" id="title" placeholder="Enter post title" value={formData.title} onChange={handleInputChange} /></div>
          <div className=""><label htmlFor="description">Description</label><br /><textarea name="description" id="description" cols="25" rows="8" placeholder="Enter post description" value={formData.description} onChange={handleInputChange}></textarea></div>
          <div className=""><label htmlFor="tags">Tags</label><br /><input type="text" name="tags" id="tags" placeholder="Enter hash tags, seperate them with commas" /></div>
          <div className=""><label htmlFor="image">Image</label><br /><input type="text" name="image" id="image" placeholder="Enter image file name" value={formData.image} onChange={handleInputChange} /></div>
          <div className=""><button type="submit">Create</button></div>
        </form>
      </div>
    </div>
  </div>
}

export default CreatePost;