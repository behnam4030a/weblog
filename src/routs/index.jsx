import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import App from "../App";
import SingleBlog from "../components/SingleBlog";
import CreateBlog from "../components/CreateBlog";
import EditPost from "../components/EditPost";
import UsersList from "../components/UsersList";
import UserPage from "../components/UserPage";

export const router = createBrowserRouter([
    {
        path:"/",
        element:<MainLayout/>,
        errorElement:(<h3 className="text-center">چیزی پیدا نکردیم متاسفانه</h3>),
        children:[
            {
                path:"/",
                element:<App/>
            },
            {
                path:"/blogs/:blogId",
                element:<SingleBlog/>
            },
            {
                path:"/blogs/createBlog",
                element:<CreateBlog/>
            },
            {
                path:"/blogs/editPost/:blogId",
                element:<EditPost/>
            },
            {
                path:"/users",
                element:<UsersList/>
            },
            {
                path:"/users/:userId",
                element:<UserPage/>
            }
        ]
    }
])