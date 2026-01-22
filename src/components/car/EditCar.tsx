import { useLoaderData, useNavigate } from "react-router-dom"
import { useState } from "react"
import type { FormEvent } from "react"
import type { CarType } from "../../types/CarType"
import './EditCar.css'

export default function EditCar() {
  const car: CarType = useLoaderData()
  const navigate = useNavigate()

    const [formData, setFormData] = useState({
    make: car.make || "",
    model: car.model || "",
    year: car.year !== undefined ? car.year.toString() : "",
    engineSize: car.engineSize || "",
    price: car.price !== undefined ? car.price.toString() : "",
    color: car.color || "",
    description: car.description || "",
    doors: car.doors !== undefined ? car.doors.toString() : "",
    seats: car.seats !== undefined ? car.seats.toString() : "",
    img: car.img || "",
    isExist: car.isExist || false
    })


  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    try {
      const res = await fetch(`http://localhost:3000/cars/${car.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          year: Number(formData.year),
          price: Number(formData.price),
          doors: Number(formData.doors),
          seats: Number(formData.seats)
        })
      })

      if (!res.ok) throw new Error("Помилка при редагуванні")

      alert("Автомобіль успішно оновлено")
      navigate(`/cars/${car.id}`)
    } catch (error) {
      alert("Помилка сервера")
    }
  }

  return (
    <div className="form-page">
      <button className="back-btn" onClick={() => navigate(-1)}>← Назад</button>

      <div className="register-card">
        <h2 className="form-title">Редагувати {car.make} {car.model}</h2>

        <form onSubmit={handleSubmit} className="register-form">
          <input name="make" value={formData.make} onChange={handleChange} placeholder="Марка автомобіля" />
          <input name="model" value={formData.model} onChange={handleChange} placeholder="Модель" />
          <input name="year" value={formData.year} onChange={handleChange} placeholder="Рік" />
          <input name="engineSize" value={formData.engineSize} onChange={handleChange} placeholder="Двигун" />
          <input name="price" value={formData.price} onChange={handleChange} placeholder="Ціна" />
          <input name="color" value={formData.color} onChange={handleChange} placeholder="Колір" />
          <input name="doors" value={formData.doors} onChange={handleChange} placeholder="Двері" />
          <input name="seats" value={formData.seats} onChange={handleChange} placeholder="Місць" />
          <input name="img" value={formData.img} onChange={handleChange} placeholder="URL зображення" />
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Опис"></textarea>

          <button type="submit" style={{ marginTop: 10 }}>Зберегти зміни</button>
        </form>
      </div>
    </div>
  )
}
