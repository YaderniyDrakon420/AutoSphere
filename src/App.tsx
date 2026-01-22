import type { CarType } from "./types/CarType"
import { useLoaderData, useSearchParams, NavLink } from "react-router-dom"

function App() {
  const data: CarType[] = useLoaderData()
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";

  const filteredCars = data.filter(
    (car) =>
      (car.make || "")
        .toLowerCase()
        .startsWith(query.toLowerCase())
  );

  return (
    <div className="recommended-block">
  <h2 className="recommended-title">Популярні автомобілі</h2>
  <div className="recommended-grid">
    {filteredCars.map((car) => (
      <div key={car.id} className="car-card">
        <div className="car-img-wrapper">
          <img src={car.img} alt={car.make} className="car-img"/>
        </div>
        <div className="car-info">
          <h3 className="car-title">
            <NavLink to={`/cars/${car.id}`}>{car.make}</NavLink>
          </h3>
          <p className="car-year-color">{car.model}</p>
          <p className="car-engine-doors">{car.engineSize}</p>
          <p className="car-description">
            {car.description || "Опис машини відсутній"}
            <span className={car.isExist ? "inStock" : "outStock"}>
              {car.isExist ? "В наявності" : "Немає в наявності"}
            </span>
          </p>
        </div>
        <div className="car-footer">
          <span className="car-price">
            {car.price ? `${car.price} грн` : "—"}
          </span>
          <button disabled={!car.isExist}>Buy</button>
        </div>
      </div>
    ))}
  </div>

  <div className="view-all-wrapper">
    <button className="view-all-btn">
      <NavLink to="/cars" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Дивитись всі авто</NavLink>
      </button>
  </div>
</div>

  )
}

export default App