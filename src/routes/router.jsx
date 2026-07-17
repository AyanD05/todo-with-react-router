import { createBrowserRouter } from "react-router-dom";
import App from "../App.jsx";
import Home from "../pages/Home.jsx";
import TodoForm from "../components/TodoForm.jsx";
import TodoView from "../pages/TodoView.jsx";
import Login from "../pages/Login.jsx";


const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "task",
                element: <TodoForm />
            },
            {
                path: "task/:taskIndex",
                element: <TodoView />
            }
        ]
    }
]);

export default router;