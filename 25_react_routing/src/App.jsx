import {createBrowserRouter, RouterProvider} from 'react-router-dom';

import './App.css'
import Home from './components/Home';
import About from './components/About';
import Team from './components/Team';
import Company from './components/Company';
import Dashboard from './components/Dashboard';
import Navbar from './components/Navbar';
import ParameterComponent from './components/ParameterComponent';

const router = createBrowserRouter(
  [
    {
      path:"/",
      element:
        <div>
          <Navbar/>
          <Home/>
        </div>
    },
    {
      path:"about",
      element:
        <div>
          <Navbar/>
          <About/>
        </div>,
      children:[
        {
          path:"team",
          element:
            <div>
              <Navbar/>
              <Team/>
            </div>,

        },
        {
          path:"company",
          element:
            <div>
              <Navbar/>
              <Company/>
            </div>,
        }
      ]
    },
    {
      path:"/dashboard",
      element:
        <div>
          <Navbar/>
          <Dashboard/>
        </div>
    },
    {
      path: "/student/:id",
      element: 
        <div>
          <Navbar/>
          <ParameterComponent />
        </div>
    }
  ]
);

function App() {

  return (
    <div>
      <RouterProvider router={router}/>
    </div>
  )
}

export default App
