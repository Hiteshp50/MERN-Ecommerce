
import Home from './features/home/Home'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

import Login from './features/authentication/Login'
import RootLayout from './components/RootLayout'
import PageNotFound from './features/pagenotFound/PageNotFound'
import AdminPanel from './features/admin/AdminPanel'
import Register from './features/authentication/Register'
import ProductEdit from './features/admin/ProductEdit'
import ProductAddForm from './features/admin/ProductAddForm'
import CheckOut from './features/carts/CheckOut'
import Order from './features/orders/Order'
// import ProductAddForm from './features/admin/ProductAddForm'

function App() {
 
  const router = createBrowserRouter([{
    path: '/',
    element: <RootLayout/>,
    children: [
      {
        index: '/',
        element: <Home/>,
      },
      {
        path: '/login',
        element: <Login />
      },
      {
        path: 'signup',
        element: <Register />
      },
      {
        path: 'admin-panel',
        element: <AdminPanel />
      },
      {
        path: 'product-edit/:id',
        element: <ProductEdit />
      },
      {
        path: 'order/:id',
        element: <Order />
      },
      {
        path: 'product-add',
        element: <ProductAddForm />
      },
      {
        path: 'check-out',
        element: <CheckOut />
      },

      {
        path: '*',
        element: <PageNotFound />
      },
      

    ]
    }
  ]
  )

  return <RouterProvider router={router}/>
}

export default App
