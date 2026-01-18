

function OtherForecast({lessdata}) {
  
  const humidity = lessdata?.current?.relative_humidity_2m
  const humidity_unit = lessdata?.current_units?.relative_humidity_2m
  const apparent = lessdata?.current?.apparent_temperature
  const apparent_unit = lessdata?.current_units?.apparent_temperature
  const wind = lessdata?.current?.wind_speed_10m
  const wind_unit = lessdata?.current_units?.wind_speed_10m
  const precipitation = lessdata?.current?.precipitation
  const precipitation_unit = lessdata?.current_units?.precipitation

  const dummydata = {
    "Feels like": [apparent, apparent_unit],
    Humidity: [humidity, humidity_unit],
    Wind: [wind, wind_unit],
    Precipitation: [precipitation, precipitation_unit],
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-4 flex-wrap gap-3">
        {Object.entries(dummydata).map(([key, value]) => {
          return (
            <div
              className="bg-light-smallbox dark:bg-neutral-700 rounded-xl p-4 flex flex-col transition gap-4 justify-center 
                        ease-in-out duration-300 hover:-translate-y-1"
            >
              <h4 className="text-neutral-800 dark:text-white text-xl wrap-break-word max-[1144px]:text-lg">
                {key}
              </h4>
              <div className="flex gap-1 flex-wrap">
                  <span className="text-neutral-800 dark:text-white text-3xl">{value[0]}</span>
                  <span className="text-neutral-800 dark:text-white text-3xl">{value[1]}</span>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default OtherForecast;
