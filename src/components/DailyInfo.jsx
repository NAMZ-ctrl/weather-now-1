import { months, days, wmo } from "../data";

function DailyData({ func, each, dailycode, temps }) {

  const index = func(each)[1];

  return (
    <>
      <div className="bg-light-smallbox flex flex-col items-center dark:bg-neutral-700 transition duration-300 hover:scale-[1.1] hover:cursor-pointer justify-between rounded-2xl p-2">
        <div className="text-neutral-800 dark:text-white text-xl font-medium">{func(each)[0]}</div>
        <img src={wmo[dailycode[index]]["state"]} alt="" />
        <div className="flex justify-between items-center">
          {temps.map((temp, i) => {
            return <div className={`${i === 0 ? "text-neutral-800 dark:text-neutral-200 pr-2" : "text-neutral-700 dark:text-neutral-300"} text-md font-medium`}>{temp[index]}</div>
          })}
        </div>
      </div>
    </>
  );
}

function DailyInfo({ data }) {
  
  const sunrise = data?.daily?.sunrise;
  const dailycode = data?.daily?.weather_code;
  const temp_2m_max = data?.daily?.temperature_2m_max;
  const temp_2m_min = data?.daily?.temperature_2m_min;


  const getDaily = (date) => {
    const sliced = date.slice(0, 10);
    const weekday = new Date(sliced);
    const day = days[weekday.getDay()];
    const index = days.indexOf(day);
    return [day.slice(0, 3), index];
  };
  return (
    <>
      <div className="grid grid-rows-[auto_auto] gap-4">
        <div className="text-neutral-900 dark:text-white text-2xl">Daily forecast</div>
        <div className="grid max-[450px]:grid-cols-3 max-[794px]:grid-cols-4 min-[795px]:grid-cols-7 gap-2">
          {sunrise &&
            dailycode &&
            sunrise.map((each) => {
              return (
                <DailyData func={getDaily} each={each} dailycode={dailycode} temps={[temp_2m_max, temp_2m_min]}/>
              );
            })}
        </div>
      </div>
    </>
  );
}

export default DailyInfo;
