// // import React from "react";
// // import ReactDOM from "react-dom/client";
// // import { BrowserRouter, Route, Routes } from "react-router-dom";
// // import "./index.css";
// // import Home from "./components/Home";

// // const root = ReactDOM.createRoot(document.getElementById("root"));
// // root.render(
// //   <React.StrictMode>
// //     <BrowserRouter>
// //       <Routes>
// //         <Route path="/*" element={<Home />} />
// //       </Routes>
// //     </BrowserRouter>
// //   </React.StrictMode>
// // );
// import React, { useEffect } from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import "./index.css";
// import Home from "./components/Home";


// function App() {

//   useEffect(() => {

//     const params = new URLSearchParams(
//       window.location.search
//     );

//     const token = params.get("token");


//     console.log("TOKEN FROM URL:", token);


//     if (token) {

//       localStorage.setItem(
//         "token",
//         token
//       );


//       // Remove token from URL after saving
//       window.history.replaceState(
//         {},
//         document.title,
//         "/"
//       );

//     }


//   }, []);


//   return (

//     <BrowserRouter>

//       <Routes>

//         <Route 
//           path="/*" 
//           element={<Home />} 
//         />

//       </Routes>

//     </BrowserRouter>

//   );

// }



// const root = ReactDOM.createRoot(
//   document.getElementById("root")
// );


// root.render(

//   <React.StrictMode>

//     <App />

//   </React.StrictMode>

// );
import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./index.css";
import Home from "./components/Home";

function App() {
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    const token = params.get("token");
    const user = params.get("user");

    console.log("TOKEN:", token);
    console.log("USER:", user);

    // Save token
    if (token) {
      localStorage.setItem("token", token);
    }

    // Save user
    if (user) {
      try {
        const decodedUser = JSON.parse(decodeURIComponent(user));
        localStorage.setItem("user", JSON.stringify(decodedUser));
      } catch (error) {
        console.error("Error parsing user:", error);
      }
    }

    // Remove query parameters from URL
    if (token || user) {
      window.history.replaceState({}, document.title, "/");
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);