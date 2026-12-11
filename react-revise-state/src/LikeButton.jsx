import { useState } from "react";
export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  function toggleLike() {
    setLiked(!liked);
    // console.log("We are going to toggle the like button");
  }
  let likeButtonStyle = {color: "red"};


  return (
    <>
      <p onClick={toggleLike}>
        {!liked ? (
          <i className="fa-pixel fa-regular fa-heart" style={likeButtonStyle}></i>
        ) : (
          <i className="fa-notdog-duo fa-solid fa-heart"></i>
        )}
      </p>
    </>
  );
}
