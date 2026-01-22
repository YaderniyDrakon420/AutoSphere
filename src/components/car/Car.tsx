import { useLoaderData, useNavigate } from "react-router-dom"
import type { CarType } from "../../types/CarType"
import './Car.css'

export default function Car() {
  const car: CarType = useLoaderData()
  const navigate = useNavigate()

  const handleDelete = async () => {
    if (!window.confirm(`Видалити ${car.make} ${car.model}?`)) return

    try {
      const res = await fetch(`http://localhost:3000/cars/${car.id}`, {
        method: "DELETE",
      })

      if (!res.ok) throw new Error("Помилка при видаленні")

      alert("Автомобіль видалено")
      navigate("/cars")
    } catch (error) {
      alert("Помилка сервера")
    }
  }

  const handleEdit = () => {
    navigate(`/cars/edit/${car.id}`)
  }

  return (
    <div className="car-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Назад</button>

      <div className="car-card">
        <img src={car.img} alt={car.make} className="car-img" />
        <div className="car-info">
          <h2 className="car-title">{car.make} {car.model}</h2>

          <div className="car-specs">
            <p>Рік: {car.year}</p>
            <p>Колір: {car.color}</p>
            <p>Двигун: {car.engineSize}</p>
            <p>Двері: {car.doors}</p>
            <p>Місць: {car.seats}</p>
            <span className={car.isExist ? "inStock" : "outStock"}>
              {car.isExist ? "В наявності" : "Немає в наявності"}
            </span>
          </div>

          <p className="car-description">{car.description || "Опис машини відсутній"}</p>
          <span className="car-price">{car.price ? `${car.price} грн` : "—"}</span>

          <div style={{ marginTop: 20, display: "flex", gap: "10px" }}>
            <button onClick={handleEdit} style={{ background: "#1976d2", color: "#fff" }}>
              Редагувати
            </button>
            <button onClick={handleDelete} style={{ background: "red", color: "#fff" }}>
              Видалити
            </button>
            <button disabled={!car.isExist} style={{ background: "#1e90ff", color: "#fff" }}>
              Buy
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
