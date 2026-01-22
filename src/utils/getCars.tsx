import type { CarType } from "../types/CarType"

async function getCars({ request }: { request: Request }) {
    const url = new URL(request.url)
    const params = url.searchParams

    const make = params.get("make")
    const year = params.get("year")
    const color = params.get("color")
    const engine = params.get("engine")
    const priceMin = params.get("priceMin")
    const priceMax = params.get("priceMax")

    const response = await fetch(import.meta.env.VITE_URL_SERVER + "/cars")
    let cars: CarType[] = await response.json()

    cars = cars.filter(car => {
        if (make && car.make !== make) return false
        if (year && car.year !== undefined && car.year !== Number(year)) return false
        if (color && car.color !== color) return false
        if (engine && car.engineSize !== engine) return false
        if (priceMin && car.price !== undefined && car.price < Number(priceMin)) return false
        if (priceMax && car.price !== undefined && car.price > Number(priceMax)) return false
        return true
    })

    return cars
}

export default getCars
