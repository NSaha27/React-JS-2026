import {useState} from "react";
import { useContext } from "react";
import { SlLike } from "react-icons/sl";
import { SlDislike } from "react-icons/sl";
import { LiaCommentSolid } from "react-icons/lia";
import { FaRegShareFromSquare } from "react-icons/fa6";

import { PostContext } from "../PostContextProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Home() {
  const [ state, dispatch ] = useContext(PostContext);
  const [hideCommentSection, setHideCommentSection] = useState(true);
  const [textInput, setTextInput] = useState({comment: ""});

  const handleDispCommentSection = () => {
    setHideCommentSection(!hideCommentSection);
  }
  const handleInputChange = (ev) => {
    setTextInput({...textInput, comment: ev.target.value});
  }
  const handleCommentSubmit = (ev) => {
    ev.preventDefault();

    dispatch({type: "COMMENT_A_POST", payload: textInput.comment});
    setTextInput({comment: ""});
  }
  const routes = [
    {path: "/", pathTitle: "Home"},
    {path: "/user/login", pathTitle: "Login / Register"},
  ];

  return (
    <div className="container">
      <header className="">
        <h1 className="">All Posts</h1>
        <Navbar routes={routes} />
      </header>
      <main className="">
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
                <div className="">
                  <SlLike onClick={() => dispatch({ type: "LIKE_A_POST" })} />
                  <SlDislike
                    onClick={() => dispatch({ type: "DISLIKE_A_POST" })}
                  />
                  <LiaCommentSolid onToggle={handleDispCommentSection} />
                  <FaRegShareFromSquare />
                </div>
                {hideCommentSection ? null : 
                <div className="">
                  <textarea name="comment" id="comment" className="" placeholder="enter your comment here..." rows={8} cols={25} value={textInput.comment} onChange={handleInputChange}></textarea>
                  <button className="" onClick={handleCommentSubmit}>Submit</button>
                </div>}
              </div>
            </div>;
          })
        )}
      </main>
      <Footer />
    </div>
  );
}

export default Home;
