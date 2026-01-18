import retryimg from "/images/icon-retry.svg";
import errorimg from "/images/icon-error.svg";

function ErrorMessage({retry}){

  return (
    <>
      <div className="flex flex-col gap-3 items-center justify-center">
        <img src={errorimg} alt="" />
        <h1 className="dark:text-white text-neutral-600 text-3xl font-bold text-center">Something went wrong</h1>
        <p className="dark:text-white text-neutral-600 text-center max-w-110">We couldn't connect to the server(API error).Please try again in a few moments</p>
        <div className="flex items-center gap-2 bg-neutral-600 p-2 rounded-lg text-white hover:cursor-pointer"
        onClick={() => retry(prev => prev + 1)}>
          <img src={retryimg} alt=""/>
          <div>Retry</div>
        </div>
      </div>
    </>
  )
}

export default ErrorMessage;