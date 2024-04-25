import { createBrowserRouter } from "react-router-dom";
import Layout from "./Layout";
import MyNotes from "./pages/mynotes";
import Note from "./pages/note";
import Favorites from "./pages/favorities";
import Home from "./pages/home";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/mynotes", element: <MyNotes /> },
      { path: "/note/:id", element: <Note /> },
      { path: "/favorites", element: <Favorites /> },
    ],
  },
]);

export default router;
