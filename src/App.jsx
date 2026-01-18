import { useEffect, useState } from "react";
import Header from "./components/Header";
import MainWeather from "./components/MainWeather";
import Search from "./components/Search";
import ErrorMessage from "./components/ErrorMessage";

function App() {
  // default data for the weather app
  const [data, setData] = useState({
    id: 2950159,
    name: "Berlin",
    latitude: 52.52437,
    longitude: 13.41053,
    elevation: 74,
    feature_code: "PPLC",
    country_code: "DE",
    admin1_id: 2950157,
    admin3_id: 6547383,
    admin4_id: 6547539,
    timezone: "Europe/Berlin",
    population: 3426354,
    postcodes: ["10967", "13347"],
    country_id: 2921044,
    country: "Germany",
    admin1: "State of Berlin",
    admin3: "Berlin, Stadt",
    admin4: "Berlin",
  });
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  // a usestate for theme change
  const [theme, setTheme] = useState(() => {
    const initialTheme = localStorage.getItem("theme");
    return initialTheme ? initialTheme : "light"; // fallback theme
  });

  const errorFromChild = (error) => {
    setError(error);
    console.log("error is", error);
  };

  useEffect(() => {
    const getThemeFromLocalStorage = () => {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        document.documentElement.classList.toggle(
          "dark",
          savedTheme === "dark"
        );
      }
    };
    getThemeFromLocalStorage();
  }, [theme]);

  return (
    <>
      {<Header checkTheme={setTheme} theme={theme} />}
      {error &&  <ErrorMessage retry={setRetry} />}
      {error === false && <Search giveData={setData} />}
      {error === false && <MainWeather
        checkinfo={data}
        retry={retry}
        setError={setError}
        errorToParent={errorFromChild}
      />}
    </>
  );
}

export default App;
