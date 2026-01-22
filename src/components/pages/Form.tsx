import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import './Form.css'
import { useNavigate } from "react-router-dom";

type FormData = {
  make: string;
  model: string;
  year: string;
  engineSize: string;
  price: string;
  color: string;
  description: string
  doors: string
  seats: string
  img: string
};

type Errors = {
  make?: string;
  model?: string;
  year?: string;
  engineSize?: string;
  price?: string;
  color?: string;
  description?: string
  doors?: string
  seats?: string
  img?: string
};

const Form = () => {
    const navigate = useNavigate()

    const [formData, setFormData] = useState<FormData>({
        make: "",
        model: "",
        year: "",
        engineSize: "",
        price: "",
        color: "",
        description: "",
        doors: "",
        seats: "",
        img: "" 
  });

  const [errors, setErrors] = useState<Errors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: undefined,
    }));
  };

  const validate = (): boolean => {
    const newErrors: Errors = {};

    if (!formData.make) {
      newErrors.make = "Марка автомобіля обов'язкова";
    }

    if (!formData.model) {
      newErrors.model = "Модель обов'язкова";
    } 

    if (!formData.year) {
    newErrors.year = "Рік обов'язковий";
    } else if (!/^\d+$/.test(formData.year)) {
        newErrors.year = "Рік має містити лише цифри";
    } else if (Number(formData.year) < 2000) {
        newErrors.year = "Рік має бути не менше 2000";
    }

    if (!formData.engineSize) {
        newErrors.engineSize = "Об'єм двигуна обов'язковий";
    }


    if (!formData.price) {
        newErrors.price = "Ціна обов'язкова";
    } else if (!/^\d+$/.test(formData.price)) {
        newErrors.price = "Ціна має містити лише цифри";
    }

    if (!formData.color) {
      newErrors.color = "Колір обов'язковий";
    }

    if (!formData.description) {
      newErrors.description = "Опис автомобіля обов'язковий";
    }

    if (!formData.doors) {
        newErrors.doors = "Кількість дверей обов'язкова";
    } else if (!/^\d+$/.test(formData.doors)) {
        newErrors.doors = "Кількість дверей має містити лише цифри";
    }

    if (!formData.seats) {
        newErrors.seats = "Кількість місць обов'язкова";
    } else if (!/^\d+$/.test(formData.seats)) {
        newErrors.seats = "Кількість місць має містити лише цифри";
    }

    if (!formData.img) {
      newErrors.img = "Фото автомобіля обов'язкове";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
        e.preventDefault()

        if (!validate()) return

        const newCar = {
            make: formData.make,
            model: formData.model,
            year: Number(formData.year),
            engineSize: formData.engineSize,
            price: Number(formData.price),
            color: formData.color,
            description: formData.description,
            doors: Number(formData.doors),
            seats: Number(formData.seats),
            img: formData.img,
            isExist: true
        }

        try {
            const response = await fetch("http://localhost:3000/cars", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newCar)
            })

            if (!response.ok) {
            throw new Error("Помилка при додаванні автомобіля")
            }

            setFormData({
                make: "",
                model: "",
                year: "",
                engineSize: "",
                price: "",
                color: "",
                description: "",
                doors: "",
                seats: "",
                img: ""  
            })

            const addedCar = await response.json(); 
            navigate(`/cars/${addedCar.id}`);

        } catch (error) {
            alert("Помилка сервера")
        }
        }

  return (
  <div className="register-wrapper">
    <div className="register-card">
        <div className="form-header">
        <h2 className="form-title">Нова Машина</h2>
        </div>
        
        <form noValidate onSubmit={handleSubmit} className="register-form">
        <div className="form-group">
          <input
            type="text"
            name="make"
            placeholder="Марка автомобіля"
            value={formData.make}
            onChange={handleChange}
          />
          {errors.make && <p className="error">{errors.make}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="model"
            placeholder="Модель автомобіля"
            value={formData.model}
            onChange={handleChange}
          />
          {errors.model && <p className="error">{errors.model}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="year"
            placeholder="Рік випуску"
            value={formData.year}
            onChange={handleChange}
          />
          {errors.year && <p className="error">{errors.year}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="engineSize"
            placeholder="Обʼєм двигуна (2.0)"
            value={formData.engineSize}
            onChange={handleChange}
          />
          {errors.engineSize && <p className="error">{errors.engineSize}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="price"
            placeholder="Ціна"
            value={formData.price}
            onChange={handleChange}
          />
          {errors.price && <p className="error">{errors.price}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="color"
            placeholder="Колір"
            value={formData.color}
            onChange={handleChange}
          />
          {errors.color && <p className="error">{errors.color}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="doors"
            placeholder="Кількість дверей"
            value={formData.doors}
            onChange={handleChange}
          />
          {errors.doors && <p className="error">{errors.doors}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="seats"
            placeholder="Кількість місць"
            value={formData.seats}
            onChange={handleChange}
          />
          {errors.seats && <p className="error">{errors.seats}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="img"
            placeholder="URL зображення"
            value={formData.img}
            onChange={handleChange}
          />
          {errors.img && <p className="error">{errors.img}</p>}
        </div>

        <div className="form-group">
          <input
            type="text"
            name="description"
            placeholder="Опис автомобіля"
            value={formData.description}
            onChange={handleChange}
          />
          {errors.description && (
            <p className="error">{errors.description}</p>
          )}
        </div>

        <button type="submit">Зберегти</button>
      </form>
    </div>
  </div>
)
}
export default Form
