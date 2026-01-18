import DailyInfo from "./DailyInfo";
import OtherForecast from "./OtherForecast";
import desktopback from "/images/bg-today-large.svg";
import mobileback from "/images/bg-today-small.svg";
import { months, days, wmo } from "../data.js";
import HourlyInfo from "./HourlyInfo.jsx";

function InnerInfo({ forecast, otherdata }) {

  const date = new Date();
  const weatherCode = forecast?.current?.weather_code;
  const icon = wmo?.[weatherCode]?.state;

  return (
    <>
      <div className="absolute z-3 flex flex-col max-sm:gap-4  sm:w-full max-sm:text-center sm:p-6 justify-center h-full ">
        <div className="flex sm:justify-between max-sm:flex-col max-sm:gap-4">
          <div className="flex flex-col">
            {otherdata && (
              <div className="text-3xl text-white font-bold">{`${otherdata[0]}, ${otherdata[1]}`}</div>
            )}
            <div className="text-neutral-200 font-medium">
              {days[date.getDay()]}, {months[date.getMonth()]} {date.getDate()},
              {date.getFullYear()}
            </div>
          </div>
          <div className="flex justify-between items-center">
            <div>
              {icon && <img src={icon} className="w-20 h-20 mr-3" />}
            </div>
            {forecast?.current?.temperature_2m !== undefined && (
              <div className="text-white text-5xl">
                {forecast["current"]["temperature_2m"]}
              </div>
            )}
          </div>
        </div>
        <div className="text-xl text-neutral-200">{icon && wmo[weatherCode]["description"]}</div>
      </div>
    </>
  );
}

function MainInfo({ fore, placedata }) {
  
 
  return (
    <>
      <div className="grid sm:col-span-2 grid-cols-1 w-full sm:grid-rows-[300px_0.5fr_auto] gap-4 animate-fadeInUp1 opacity-0 mt-4">
        <div className="flex text-center items-center justify-between max-sm:hidden w-full relative rounded-2xl overflow-hidden h-75">
          <img
            src={desktopback}
            alt=""
            className="w-full absolute z-2 h-full object-cover"
          />
          {fore && <InnerInfo forecast={fore} otherdata={placedata} />}
        </div>
        <div className="flex flex-col justify-center items-center sm:hidden relative w-full h-75 rounded-2xl overflow-hidden p-6">
          <img
            src={mobileback}
            alt=""
            className="w-full absolute z-2 h-full object-cover"
          />
          {fore && <InnerInfo forecast={fore} otherdata={placedata} />}
        </div>
        {fore && <OtherForecast lessdata={fore} />}
        {fore && <DailyInfo data={fore} />}
      </div>
      {fore && <HourlyInfo dataset={fore}/>}
    </>
  );
}

export default MainInfo;
