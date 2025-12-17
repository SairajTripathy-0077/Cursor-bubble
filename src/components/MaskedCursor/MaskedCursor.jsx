import React, {use, useEffect, useState} from 'react'
import './MaskedCursor.css';
import {motion} from 'framer-motion';

const MaskedCursor = () => {
  //define cursor coordinates
  const [mousePosition, setMousePosition] = useState({x: 0, y: 0});
  //define if mouse is hovering
  const [isHovering, setIsHovering] = useState(false);
  //update coordinates on mouse move
  useEffect(() => {
    const setFromEvent = (e) =>{
      setMousePosition({x: e.clientX, y: e.clientY});
    };
    window.addEventListener("mousemove", setFromEvent);

    return () => {
      window.removeEventListener("mousemove", setFromEvent);
    };
  },[]);
  
  const size = isHovering ? "250" : "50";
  

  return (
    <div className="container">
      <motion.div 
      className="mask"
      animate= {{
        webkitMaskPosition: `${mousePosition.x - size /2}px ${mousePosition.y - size/2}px`,
        webkitMaskSize: `${size}px`,
      }}
      transition={{ease: "backOut", duration: 0.4}}
      >
        <h1 onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
          not <br /> found
        </h1>
      </motion.div>
      <div className="normal">
        <h1>
          404 <br /> page
        </h1>
      </div>
    </div>
  )
}

export default MaskedCursor