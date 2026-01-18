import { useState } from "react";
import { months, days, wmo } from "../data";

function IndividualTime({ selected, data }) {
  const selectedDayKey = (() => {
    if (!data || !selected) return null;

    const entries = Object.keys(data);

    return entries.find((dateKey) => {
      const dateObj = new Date(dateKey);
      const dayName = days[dateObj.getDay()];
      return dayName === selected;
    });
  })();

  if (!selectedDayKey) {
    return <div>No data available</div>;
  }

  function formatTime(each) {
    const [h, m] = each.split(":")
    const hour24 = Number(h)
    const period = hour24 < 12 ? "AM" : "PM"
    const hour12 = hour24 % 12 || 12
  
    return `${hour12} ${period}`
  }
  return (
    <div className="flex flex-col gap-3 h-170 overflow-y-scroll p-4">
      {data[selectedDayKey].map((each) => {
        return (
          <div className="bg-light-smallbox dark:bg-neutral-700 rounded-xl flex justify-between items-center p-2">
            <div className="flex gap-3 items-center text-neutral-900 dark:text-white text-2xl">
              <img src={wmo[each.wcode]["state"]} alt="" className="w-15 h-15"/>
              <div>{formatTime(each.hour)}</div>
            </div>
            <div className="text-neutral-900 dark:text-white text-xl">{each.temperature}</div>
          </div>
        );
      })}
    </div>
  );
}

function HourlyInfo({ dataset }) {
  const times = dataset?.hourly?.time;
  const temps = dataset?.hourly?.temperature_2m;
  const firstdate = dataset?.hourly?.time?.[0].slice(0, 10); // the first date of the array of times
  const weathercode = dataset?.hourly?.weather_code;
  const date = new Date(firstdate.slice(0, 10));
  const currentday = days[date.getDay()];
  const [selectedday, setSelectedDay] = useState(currentday);

  const newObject = times.reduce((accumulator, item, index) => {
    const time = item.slice(0, 10); // this is to get the slice of time "2026-01-05"
    if (!accumulator[time]) accumulator[time] = [];
    accumulator[time].push({
      hour: item.slice(11),
      temperature: temps[index],
      wcode: weathercode[index],
    });
    return accumulator;
  }, {});

  return (
    <>
      <div className="bg-light-tallbox dark:bg-neutral-800 flex flex-col gap-6 rounded-2xl p-4 transition duration-300 hover:cursor-pointer">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-neutral-800 text-xl dark:text-white">Hourly forecast</h3>
          <div className="bg-light-somebox dark:bg-neutral-600 text-neutral-600 dark:text-white font-medium p-2 rounded-xl">
            <select
              name={selectedday}
              onChange={(e) => setSelectedDay(e.target.value)}
              value={selectedday}
              className="outline-none"
            >
              {days.map((day) => {
                return <option value={day}>{day}</option>;
              })}
            </select>
          </div>
        </div>
        {times && temps && weathercode && (
          <IndividualTime selected={selectedday} data={newObject} />
        )}
      </div>
    </>
  );
}

export default HourlyInfo;
