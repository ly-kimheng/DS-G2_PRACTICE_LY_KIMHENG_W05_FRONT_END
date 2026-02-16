
import './App.css'

const PostActions=({onLike, onShare})=>{
  return(
    <div>
      <button onClick={onLike}>Like</button>
      <button onClick={onShare}>Share</button>
    </div>
  )
}
function App(){
  return (
    <div>
      <h1>My Post</h1>
      <PostActions 
      onLike={()=>alert('You liked the post')}
      onShare={()=>alert('You shared the post!')}
      />
    </div>
  )}
export default App

