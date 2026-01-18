import { useEffect, useState } from "react";

function LoadingState() {
  return (
    <>
      <div className="flex gap-3 items-center">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="none"
          viewBox="0 0 16 16"
          className="animate-spin fill-neutral-800"
        >
          <path
            fill="currentColor"
            d="M9.25 1.5c0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25C6.75.812 7.281.25 8 .25c.688 0 1.25.563 1.25 1.25ZM8 13.25c.688 0 1.25.563 1.25 1.25 0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25 0-.688.531-1.25 1.25-1.25ZM15.75 8c0 .719-.563 1.25-1.25 1.25-.719 0-1.25-.531-1.25-1.25 0-.688.531-1.25 1.25-1.25.688 0 1.25.563 1.25 1.25Zm-13 0c0 .719-.563 1.25-1.25 1.25C.781 9.25.25 8.719.25 8c0-.688.531-1.25 1.25-1.25.688 0 1.25.563 1.25 1.25Zm.625-5.844c.719 0 1.25.563 1.25 1.25 0 .719-.531 1.25-1.25 1.25-.688 0-1.25-.531-1.25-1.25 0-.687.563-1.25 1.25-1.25Zm9.219 9.219c.687 0 1.25.531 1.25 1.25 0 .688-.563 1.25-1.25 1.25-.719 0-1.25-.563-1.25-1.25 0-.719.531-1.25 1.25-1.25Zm-9.219 0c.719 0 1.25.531 1.25 1.25 0 .688-.531 1.25-1.25 1.25-.688 0-1.25-.563-1.25-1.25 0-.719.563-1.25 1.25-1.25Z"
          />
        </svg>
        <p className="text-neutral-800 dark:text-white">Search in progress</p>
      </div>
    </>
  );
}

function ErrorMessage({message}){
  return (
    <>
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="17" fill="none" viewBox="0 0 16 17"><path fill="#fff" d="M15.094 1.406c.25-.25.656-.062.656.25v4.469a.38.38 0 0 1-.375.375h-4.5a.36.36 0 0 1-.25-.625l1.688-1.688A5.992 5.992 0 0 0 8 2.375a6.134 6.134 0 0 0-6.125 5.781c-.031.219-.188.344-.375.344H.625c-.219 0-.406-.156-.375-.375C.438 4.031 3.844.75 8 .75c2.125 0 4.063.875 5.469 2.281l1.625-1.625Zm.25 7.094c.219 0 .406.188.375.406C15.53 13 12.125 16.25 8 16.25c-2.156 0-4.094-.844-5.5-2.25L.875 15.625a.36.36 0 0 1-.625-.25v-4.5a.38.38 0 0 1 .375-.375h4.469c.312 0 .5.406.25.656l-1.688 1.688C4.75 13.969 6.281 14.625 8 14.625a6.1 6.1 0 0 0 6.094-5.75c.031-.219.187-.375.375-.375h.875Z"/></svg>
      <p>{message}</p>
    </>
  )
}
function NotFound() {
  return (
    <>
      <div>Not found</div>
    </>
  );
}

function HandleData({ data, sendDataToParent, setClicked }) {
  const clicked = (each) => {
    sendDataToParent(each);
    setClicked(true);
  };

  if (data.length === 0) return <NotFound />;
  return (
    <>
      {data.map((each, index) => {
        return (
          <div
            key={index}
            className="border-b border-neutral-600 p-3 dark:bg-neutral-700 dark:hover:bg-neutral-600 ransition-colors ease-in hover:bg-light-somebox hover:cursor-pointer rounded-lg"
            onClick={() => clicked(each)}
          >
            <h3 className="text-neutral-800 dark:text-white">{each.name}</h3>
            <p className="text-neutral-800 dark:text-white">
              {each.admin1}, {each.country}
            </p>
          </div>
        );
      })}
    </>
  );
}

function ProductSearch({ data, loading, sendParent }) {
  const [clicked, setClicked] = useState(false);
  return (
    <>
      <div
        className={`max-h-75 w-full overflow-y-scroll bg-light-smallbox dark:bg-neutral-700 rounded-lg p-2 text-white absolute top-15 z-50 ${
          clicked ? "hidden" : ""
        }`}
      >
        {loading ? (
          <LoadingState />
        ) : (
          <HandleData
            data={data}
            sendDataToParent={sendParent}
            setClicked={setClicked}
          />
        )}
      </div>
    </>
  );
}

function SideSearch({ sendDataToParent }) {
  const [value, setValue] = useState("");
  const [places, setPlace] = useState([]);
  const [isloading, setLoading] = useState(false);
  const [clear, setClear] = useState(false);
  const [data, getData] = useState({});

  let checkValue = (e) => {
    setValue(e.target.value);
  };

  const handleSelect = (place) => {
    setValue(`${place.name}, ${place.country}`);
    getData(place);
    setPlace([]);
  };

  const searchClicked = () => {
    sendDataToParent(data);
    setClear((prevclear) => !prevclear);
  };

  const isFocused = () => {
    setClear(false);
    setValue("");
  };

  useEffect(() => {
    const getData = async () => {
      try {
        setLoading(true);
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${value}&count=10&language=en&format=json`
        );
        if (!response.ok) throw new Error("Failed to fetch data");
        const data = await response.json();
        setPlace(Array.isArray(data.results) ? data.results : []); // i don't understand
        setLoading(false);
      } catch (err) {
        <ErrorMessage message={err.message}/>
      }
    };

    getData();
  }, [value]);

  return (
    <>
      <div className="grid grid-cols-[minmax(0px,400px)] gap-3 sm:grid-cols-[5fr_1fr] auto-rows-[1fr] relative">
        <div className="flex flex-col gap-3 relative">
          <div className="flex bg-light-smallbox dark:bg-neutral-700 p-3 rounded-lg gap-4 items-center">
            <div>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="21"
                height="21"
                fill="none"
                viewBox="0 0 21 21"
                className="fill-neutral-800 dark:fill-neutral-200"
              >
                <path
                  fill="currentColor"
                  d="M19.844 18.82c.195.196.195.508 0 .664l-.899.899c-.156.195-.468.195-.664 0l-4.726-4.727a.63.63 0 0 1-.117-.351v-.508c-1.446 1.21-3.282 1.953-5.313 1.953A8.119 8.119 0 0 1 0 8.625C0 4.172 3.633.5 8.125.5c4.453 0 8.125 3.672 8.125 8.125 0 2.031-.781 3.906-1.992 5.313h.508c.117 0 .234.078.351.156l4.727 4.726ZM8.125 14.875a6.243 6.243 0 0 0 6.25-6.25c0-3.438-2.813-6.25-6.25-6.25a6.243 6.243 0 0 0-6.25 6.25 6.219 6.219 0 0 0 6.25 6.25Z"
                />
              </svg>
            </div>
            <input
              type="text"
              onFocus={() => isFocused()}
              value={clear ? "" : value}
              onChange={checkValue}
              placeholder="Search for a place..."
              className="bg-light-smallbox dark:bg-neutral-700 placeholder:text-neutral-600 dark:placeholder:text-neutral-300 caret-neutral-600 dark:caret-white outline-none
                        text-2xl text-neutral-600 dark:text-white w-4/5"
            />
          </div>
          {value && (
            <ProductSearch
              data={places}
              loading={isloading}
              sendParent={handleSelect}
            />
          )}
        </div>
        <button
          className={`bg-blue-700 text-white p-3 rounded-lg hover:cursor-pointer hover:bg-blue-500 dark:bg-blue-500 dark:hover:bg-blue-700 `}
          onClick={() => searchClicked()}
        >
          Search
        </button>
      </div>
    </>
  );
}

function Search({ giveData }) {
  const getDataFromChild = (data) => {
    giveData(data);
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center gap-10 w-full">
        <div className="text-5xl font-bold text-neutral-800 dark:text-white min-w-70 text-center text-balance leading-14 animate-fadeInUp">
          How's the sky looking today?
        </div>
        <SideSearch sendDataToParent={getDataFromChild} />
      </div>
    </>
  );
}

export default Search;
