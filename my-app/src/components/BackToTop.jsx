import React,{useState,useEffect} from "react";
import {FontAwesomeIcon} from '@fortawesome/react-fontawesome';

const BackToTop = ()=>{

  const [backtotop,setBacktotop] = useState(false);
  
  useEffect(()=>{
  
    const backtopHandler = ()=>{
      const getscrolltop = window.scrollY || document.documentElement.scrollTop;
      // console.log(getscrolltop); 
  
      setBacktotop(getscrolltop >= 350);
    }
  
    window.addEventListener("scroll",backtopHandler);
  
    return ()=>window.removeEventListener("scroll",backtopHandler);
  
  },[backtotop]);

  return(
    <>
      {/* Back to Top Button */}
      <a href="#" className={`back-to-tops ${backtotop ? 'active' : ''}`}>
        <FontAwesomeIcon icon="fa-solid fa-arrow-up-from-bracket" />
      </a>

      {/* elfsight for viber chat */}
      <div className="elfsight-app-05f1c45d-ef1b-4d60-9e64-62f0ee8d4d43" data-elfsight-app-lazy></div>
    
    </>
  )
};

export default BackToTop;