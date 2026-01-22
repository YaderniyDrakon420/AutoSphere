import "./SearchCars.css"
import { useNavigate } from "react-router-dom"
import { useState } from "react"

export default function SearchCars() {
    const navigate = useNavigate()

    const [make, setMake] = useState("")
    const [year, setYear] = useState("")
    const [color, setColor] = useState("")
    const [engine, setEngine] = useState("")
    const [priceMin, setPriceMin] = useState("")
    const [priceMax, setPriceMax] = useState("")

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()

        const params = new URLSearchParams()
        if (make) params.append("make", make)
        if (year) params.append("year", year)
        if (color) params.append("color", color)
        if (engine) params.append("engine", engine)
        if (priceMin) params.append("priceMin", priceMin)
        if (priceMax) params.append("priceMax", priceMax)

        navigate(`/cars?${params.toString()}`)
    }

    return (
        <div className="search-page">
            <h1>Пошук автомобілів</h1>
            <div className="form-with-back">
                <form className="search-form" onSubmit={handleSearch}>
                    <div className="form-group">
                        <label htmlFor="make">Марка автомобіля</label>
                        <select id="make" value={make} onChange={e => setMake(e.target.value)}>
                            <option value="">Всі марки</option>
                            <option value="Toyota">Toyota</option>
                            <option value="BMW">BMW</option>
                            <option value="Ford">Ford</option>
                            <option value="Tesla">Tesla</option>
                            <option value="Audi">Audi</option>
                            <option value="Mercedes">Mercedes</option>
                            <option value="Honda">Honda</option>
                            <option value="Volkswagen">Volkswagen</option>
                            <option value="Kia">Kia</option>
                            <option value="Chevrolet">Chevrolet</option>
                            <option value="Nissan">Nissan</option>
                            <option value="Mazda">Mazda</option>
                            <option value="Subaru">Subaru</option>
                            <option value="Hyundai">Hyundai</option>
                            <option value="Volvo">Volvo</option>
                            <option value="Porsche">Porsche</option>
                            <option value="Jaguar">Jaguar</option>
                            <option value="Lexus">Lexus</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="year">Рік випуску</label>
                        <input type="number" id="year" placeholder="Наприклад: 2022" value={year} min={2020}  onChange={e => setYear(e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label htmlFor="color">Колір</label>
                        <select id="color" value={color} onChange={e => setColor(e.target.value)}>
                            <option value="">Всі кольори</option>
                            <option value="Червоний">Червоний</option>
                            <option value="Синій">Синій</option>
                            <option value="Чорний">Чорний</option>
                            <option value="Cірий">Сірий</option>
                            <option value="Жовтий">Жовтий</option>
                            <option value="Білий">Білий</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label htmlFor="engine">Об'єм двигуна (л)</label>
                        <select id="engine" value={engine} onChange={e => setEngine(e.target.value)}>
                            <option value="">Всі двигуни</option>
                            <option value="1.4L">1.4L</option>
                            <option value="2.0L">2.0L</option>
                            <option value="2.4L">2.4L</option>
                            <option value="2.5L">2.5L</option>
                            <option value="1.5L">1.5L</option>
                            <option value="3.0L">3.0L</option>
                            <option value="5.0L V8">5.0L V8</option>
                            <option value="3.6L V6">3.6L V6</option>
                            <option value="2.0L Turbo">2.0L Turbo</option>
                            <option value="3.0L Turbo">3.0L Turbo</option>
                            <option value="3.0L V6">3.0L V6</option>
                            <option value="5.3L V8">5.3L V8</option>
                            <option value="3.5L V6">3.5L V6</option>
                            <option value="Електричний">Електричний</option>
                        </select>
                    </div>

                    <div className="form-group range-group">
                        <label>Ціновий діапазон (грн)</label>
                        <div className="range-inputs">
                            <input type="number" placeholder="Мін" value={priceMin} min={10000} step={1000} onChange={e => setPriceMin(e.target.value)} />
                            <input type="number" placeholder="Макс" value={priceMax} min={10000} step={1000} onChange={e => setPriceMax(e.target.value)} />
                        </div>
                    </div>
                    <button type="submit" className="search-btn">Знайти автомобілі</button>
                </form>
                <div className="back-wrapper">
                </div>
            </div>
        </div>
    )
}
