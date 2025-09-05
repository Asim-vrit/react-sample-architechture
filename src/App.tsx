import { RouterProvider } from "react-router";
import "./App.css";
import { router } from "./config/router";
import HomeContextProvider from "./context/Providers/HomeContextProvider";

function App() {
  return (
    <HomeContextProvider>
      <RouterProvider router={router} />
    </HomeContextProvider>
  );
}

export default App;
