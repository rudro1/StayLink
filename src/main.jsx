import { render } from 'preact'
import './index.css'
import { App } from './app.jsx'
// import HomeLayout from './Layouts/HomeLayout.jsx'
// import router from './Root/Router.jsx'
// import { RouterProvider } from 'react-router'

// render(<RouterProvider router={router}></RouterProvider>, document.getElementById('app'))
import { RouterProvider } from "react-router";
import router from './Root/Router.jsx';
import { createRoot } from 'preact/compat/client';
import { StrictMode } from 'react';
createRoot(document.getElementById("app")).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>
);