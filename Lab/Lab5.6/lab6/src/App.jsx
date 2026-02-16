import { useState } from 'react'
import './App.css'

function App(){
  const [post, setPosts]=useState([]);
  const [newContent, setNewContent]=useState("");

  const handleAdd=()=>{
    //task: update posts with a new object {id, text, newContent}
    if(newContent.trim()==="")return;
    const newPost={
      id:post.length+1,
      text:newContent
    };
    setPosts([...post,newPost]);
    setNewContent("");
  };
  return(
    <div style={{padding:"20px"}}>
      <h2>Simple Post App</h2>
      <input 
      type="text"
      placeholder='Enter something...'
      value={newContent}
      onChange={(e)=>setNewContent(e.target.value)}
      />
      <button onClick={handleAdd} style={{marginLeft:"10px"}}>
        Add
      </button>
            <div style={{ marginTop: "20px" }}>
        {post.map((post) => (
          <p key={post.id}>
            {post.id}. {post.text}
          </p>
        ))}
      </div>
    </div>

  );
}

export default App
