
// import './App.css'

// const PostImage=({url})=>{
//   if(!url){
//     return (
//       <div className='img-wrapper gray-box'></div>
//     )
//   }
//   return (<div className='img-wrapper'>
//     <img src={url} alt="post" />
//   </div>)
// };

// export default PostImage

import './App.css';

const PostImage = ({url}) => {
  // const url = "https://i.pinimg.com/736x/cc/1a/6d/cc1a6d1b3472a8eee6bd469606188b08.jpg"; // <-- hardcoded image URL

  return (
    <div className="img-wrapper">
      {url ? (
        <img src={url} alt="post" style={{ maxWidth: '100%' } } />
      ) : (
        <div className="gray-box"></div>
      )}
    </div>
  );
};

export default PostImage;
