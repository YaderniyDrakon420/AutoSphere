async function getCarsForHome() {
  const response = await fetch(
    import.meta.env.VITE_URL_SERVER + "/cars?_start=7&_limit=3"
  );
  return response.json();
}
export default getCarsForHome;