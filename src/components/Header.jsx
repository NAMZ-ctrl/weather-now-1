import logo from "/images/logo.svg";
import logo_light from "/images/logo-light.svg";
import dropdown from "/images/icon-dropdown.svg";
import setting from "/images/icon-units.svg";
import checkmark from "/images/icon-checkmark.svg"
import { Sun, Moon} from "lucide-react";
import { useState } from "react";

function Header({ checkTheme, theme }) {

  const [selected, setSelected] = useState({
    Temperature: "Celcius (C)",
    "Wind Speed": "Km/h",
    Precipitation: "Millimeters (mm)"
  });

  const selectdict = {
    Temperature: ["Celsius (C)", "Fahrenheit (F)"],
    "Wind Speed": ["Km/h", "mph"],
    Precipitation: ["Millimeters (mm)", "Inches (in)"],
  };

  const length = Object.keys(selectdict).length;
  const [click, setClicked] = useState(false);
  const [select, setSelect] = useState(false);

  const changeTheme = () => {
    checkTheme((prevTheme) => {
      const newTheme = prevTheme === "light" ? "dark" : "light";
      localStorage.setItem("theme", newTheme); // this is where localstorage is created
      return newTheme;
    });
  };

  return (
    <>
      <header className="flex min-h-12 justify-between items-center">
        <div className="flex items-center justify-center">
          <img src={theme === "dark" ? logo : logo_light} alt="" className="" />
        </div>
        <div className="flex gap-3 text-white hover:cursor-pointer items-center">
          <button
            className="relative w-10 h-10 flex justify-center items-center hover:cursor-pointer"
            onClick={changeTheme}
          >
            <Sun
              className={`w-full h-full absolute transition-opacity ease-in text-neutral-800 dark:text-white ${
                theme === "dark" ? "opacity-100 z-2" : "opacity-0 z-1"
              }`}
            />
            <Moon
              className={`w-full h-full absolute transition-opacity ease-in text-neutral-800 dark:text-white ${
                theme === "light" ? "opacity-100 z-2" : "opacity-0 z-1"
              }`}
            />
          </button>
          <div className="flex flex-col gap-3">
            <div
              className="text-neutral-800 text-xl bg-light-smallbox dark:bg-neutral-700 dark:text-white p-2 rounded-lg flex gap-3"
              onClick={() => setClicked((prev) => !prev)}
            >
              <img src={setting} alt="" />
              <div>Units</div>
              <img
                src={dropdown}
                className={`transition-all duration-300 ${
                  click && "-rotate-180"
                }`}
              />
            </div>
            <div
              className={`bg-light-smallbox dark:bg-neutral-600 p-2 absolute w-50 sm:top-20 sm:right-[8%] max-sm:top-20 z-3 rounded-lg ${
                click ? "block" : "hidden"
              }`}
            >
              {Object.keys(selectdict).map((each, index) => {
                return (
                  <div className="w-full">
                    <div className="text-neutral-600 dark:text-neutral-300 ml-2.5">{each}</div>
                    <div className="flex flex-col w-full gap-1">
                      {selectdict[each].map((unit) => {
                        return (
                          <div className="flex justify-between w-full transition-all duration-150  hover:bg-light-somebox dark:hover:bg-neutral-700 rounded-lg p-2" onClick={() => setSelect(prev => !prev)}>
                            <div className="w-full">{unit}</div>
                            <img src={checkmark} alt="" className={`${select ? 'block' : 'hidden'}`}/>
                          </div>
                        );
                      })}
                    </div>
                    <hr
                      className={`mt-2 mb-2 text-neutral-300 ${
                        index === length - 1 ? "hidden" : ""
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
