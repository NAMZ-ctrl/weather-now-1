import { useEffect, useState } from "react";
import MainInfo from "./MainInfo";
import load from "/images/icon-loading.svg";


function Loading() {
  return (
    <>
      <div className="flex flex-col gap-5 items-center justify-center">
        <img src={load} alt="" className="animate-spin w-10 h-10"/>
        <div className="text-3xl text-neutral-800 dark:text-white">Loading weather data</div>
      </div>
    </>
  );
}

function MainWeather({ checkinfo, retry, setError, errorToParent}) {

  const [forecast, setForecast] = useState(null);
  const [loaded, isLoading] = useState(false);

  useEffect(() => {
    console.log("hello world", retry)
    isLoading(true);
    setError(false);
    const endpoint = new URL("https://api.open-meteo.com/v1/forecast");
    const params = new URLSearchParams({
      latitude: checkinfo.latitude,
      longitude: checkinfo.longitude,
      hourly: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "precipitation_probability",
        "precipitation",
        "weather_code",
        "surface_pressure",
        "wind_speed_10m",
        "wind_direction_10m",
      ].join(","),
      daily: [
        "weather_code",
        "temperature_2m_max",
        "temperature_2m_min",
        "sunrise",
        "sunset",
        "uv_index_max",
        "precipitation_sum",
        "wind_speed_10m_max",
      ].join(","),
      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "apparent_temperature",
        "precipitation",
        "weather_code",
        "surface_pressure",
        "wind_speed_10m",
        "wind_direction_10m",
        "visibility",
      ].join(","),
      forecast_days: 7,
    });
    const url = `${endpoint}?${params.toString()}`;
    const fetching = async () => {
      try {
        const response = await fetch(url);
        if (!response.ok){
          isLoading(false);
          throw new Error("request is not correct");
        } 
        const data = await response.json();
        setForecast(data);
        isLoading(false)
      } catch (err) {
        isLoading(false)
        setError(true)
       // i have to send the data to the main app
        errorToParent(true);
      }
    };

    fetching();
    console.log(retry);
  }, [checkinfo, retry]);

  return (
    <>
      <div className={`grid place-self-center gap-y-4 ${loaded ? 'sm:grid-cols-1' : 'min-[1132px]:grid-cols-[1fr_1fr_1fr] max-[1131px]:grid-cols-1'} sm:gap-4 sm:w-9/10`}>
        {/* {error && <ErrorMessage retry={setRetry}/>} */}
        {loaded && <Loading/>}
        {forecast && <MainInfo fore={forecast} placedata={[checkinfo.name, checkinfo.country]} />}
      </div>
    </>
  );
}

export default MainWeather;
