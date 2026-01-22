import { NavLink, useLoaderData } from "react-router-dom"
import type { CarType } from "../../types/CarType"
import './CarList.css'

export default function CarList() {
    const cars = useLoaderData() as CarType[]

    if (!cars || cars.length === 0) {
        return <div className="empty">Нічого не знайдено</div>
    }

    return (
        <div className="grid">
            {cars.map(car => (
                <div className="car-card" key={car.id}>
                    <img src={car.img} alt={car.make} className="car-img"/>
                    <div className="car-info">
                        <h2 className="car-title">
                            <NavLink to={`/cars/${car.id}`}>{car.make} {car.model}</NavLink>
                        </h2>
                        <p className="car-year-color">{car.year}, {car.color}</p>
                        <p className="car-engine-doors">{car.engineSize}</p>
                        <p className="car-description">
                            {car.description || "Опис машини відсутній"}
                            <span className={car.isExist ? "inStock" : "outStock"}>
                                {car.isExist ? "В наявності" : "Немає в наявності"}
                            </span>
                        </p>
                        <span className="car-price">{car.price ? `${car.price} грн` : "—"}</span>
                        <button disabled={!car.isExist}>Buy</button>
                    </div>
                </div>
            ))}
        </div>
    )
}
