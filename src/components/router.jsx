import {createBrowserRouter} from "react-router-dom";
import {MainPage} from "../pages/MainPage/MainPage.jsx";
import {Layout} from "./Layout.jsx";
import {Done} from "./Done.jsx";

export const router = createBrowserRouter([{
    path: '/',
    element: <Layout/>,
    children: [
        { index: true , element: <MainPage/> },
        { path: 'done', element: <Done/> },
        { path: '*', element: <h1>NotFound 404</h1> }
    ]
}])