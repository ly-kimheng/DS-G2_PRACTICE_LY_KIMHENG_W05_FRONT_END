import { useState } from "react";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([
    { id: 1, text: "Hello", isEdited: false }
  ]);

  const markAsEdited = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id
        ? { ...post, isEdited: !post.isEdited } // flip value
        : post
    );

    setPosts(updatedPosts);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Post List</h2>

      {posts.map((post) => (
        <div key={post.id}>
          <p>
            {post.text} {post.isEdited && "(Edited)"}
          </p>
          <button onClick={() => markAsEdited(post.id)}>
            Toggle Edit
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;
