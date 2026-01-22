import { createBrowserRouter } from "react-router-dom";
import Layout from "./components/Layout";
import App from "./App";
import About from "./components/pages/About";
import CarList from "./components/car/CarList";
import getCars from "./utils/getCars";
import Car from "./components/car/Car";
import getCarsForHome from "./utils/getCarsForHome";
import SearchCars from "./components/pages/SearchCars";
import Form from "./components/pages/Form";
import EditCar from "./components/car/EditCar";

const routes = createBrowserRouter([
    {
        path:"/",
        element: <Layout/>,
        children: [
            {
                index: true,
                element: <App/>,
                loader: getCarsForHome
            },
            {
                path: "/about",
                element: <About/>
            },
            {
                path: "/cars",
                element: <CarList />,
                loader: getCars
            },
            {
                path: "/findYourCar",
                element: <SearchCars />
            },
            {
                path: "/form",
                element: <Form />
            },
            {
            path: "/cars/:id",
            element: <Car />,
            loader: async ({ params }) => {
            const res = await fetch(import.meta.env.VITE_URL_SERVER + "/cars/" + params.id);
            if (!res.ok) {
                throw new Response("Not Found", { status: 404 });
            }
            return res.json();
            }
          },
          {
            path: "/cars/edit/:id",
            element: <EditCar />,
            loader: async ({ params }) => {
                const res = await fetch(`http://localhost:3000/cars/${params.id}`)
                if (!res.ok) throw new Response("Not Found", { status: 404 })
                return res.json()
            }
            }
        ]
    }
])
export default routes