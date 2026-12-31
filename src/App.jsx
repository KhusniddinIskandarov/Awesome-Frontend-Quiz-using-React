import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import ErrorPage from "./pages/ErrorPage";
import Home from "./pages/Home";
import Quiz from "./pages/Quiz";

const router = createBrowserRouter([{
  path: "/", element: <MainLayout/>, errorElement: <ErrorPage/>,
  children: [{index: true, element: <Home/>}, {path: "quiz/:title", element: <Quiz/>}],
}]);
export default function App() { return <RouterProvider router={router}/>; }
