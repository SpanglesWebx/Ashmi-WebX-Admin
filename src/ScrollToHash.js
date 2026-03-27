// // ScrollToHash.js
// import { useEffect } from "react";
// import { useLocation } from "react-router-dom";

// export default function ScrollToHash() {
//   const { pathname, hash } = useLocation();

//   useEffect(() => {
//     if (hash) {
//       // scroll to the element with the given id
//       const element = document.querySelector(hash);
//       if (element) {
//         element.scrollIntoView({ behavior: "smooth" });
//       }
//     } else {
//       // no hash → scroll to top
//       window.scrollTo(0, 0);
//     }
//   }, [pathname, hash]);

//   return null;
// }

// src/components/ScrollToHash.jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToHash = () => {
  const location = useLocation();
  
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [location]);
  
  return null; // This component doesn't render anything
};

export default ScrollToHash;