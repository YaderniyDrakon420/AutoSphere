import { NavLink, Outlet } from "react-router-dom"
import '../App.css'

export default function Layout() {
  return (
    <div>
      <header>
        <p>Авто для кожного</p>
        <div className="logo"></div>
      </header>
      <nav
        style={{
          display: "flex",
          gap: 20,
          justifyContent: "center",
        }}
      >
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About us</NavLink>
        <NavLink to="/cars">Cars</NavLink>
        <NavLink to="/findYourCar">Find your car</NavLink>
        <NavLink to="/form">Add new car</NavLink>
      </nav>
      <Outlet></Outlet>
      <footer>
        <p>© {new Date().getFullYear()} AutoSphere. Усі права захищені.</p>
      </footer>
    </div>
  )
}