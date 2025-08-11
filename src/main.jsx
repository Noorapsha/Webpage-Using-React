import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import Layout from './Layout.jsx'
import Home from './Component/Home/Home.jsx'
import Footer from './Component/Footer/Footer.jsx'
import About from './Component/About/About.jsx'
import Contact from './Component/Contact/Contact.jsx'
import User from './Component/User/User.jsx'
import Github from './Component/Github/Github.jsx'
// import User from './Component/User/User.jsx'

// const router = createBrowserRouter([

//   {
//     path: '/',
//     element: <Layout />,
//     children: [
//       {
//         path: '/',
//         element: <Home />
//       },
//       {
//         path: "about",
//         element: <About />
//       },
//       {
//         path: " ",
//         element: <Footer />
//       },
//       {
//         path: "Contact",
//         element: <Contact />
//       }
//     ]
//   }
// ])

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path= '' element= { <Layout />}>
      <Route path='/' element= { <Home /> }/>
      <Route path='about' element= { <About /> }/>
      <Route path='contact' element= { <Contact /> }/>
      <Route path='github' element= { <Github /> }/>
      <Route path='user/:userid' element= { <User /> }/>
      <Route path=' ' element= { <Footer /> }/>
      {/* <Route path='user/:userid' element= { <User /> }/> */}
      
    </Route>
  )
)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    < RouterProvider router={router} />
  </StrictMode>,
)
