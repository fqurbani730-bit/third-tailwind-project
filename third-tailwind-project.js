export function Tailwind() {
  return (
    // general div
    <div className="flex items-center justify-center min-h-screen bg-slate-100">
      {/* cart container */}
      <div className=" flex flex-col md:flex-row p-6 m-3 space-y-10 bg-white rounded-2xl shadow-2xl md:space-y-0 md:space-x-10 md:m-0 md:p-16">
        <div className="">
          <img
            className="mx-auto hover:scale-105 duration-200 w-60"
            src="assets/headphon.jpg"
          />
        </div>
        <div className=" flex flex-col space-y-6">
          <div className="flex flex-col mb-4 space-y-3 text-center md:text-left">
            <div>
              <div className="inline-block px-3 py-1 text-ms text-white bg-black rounded-full">
                free Shipping
              </div>
            </div>
            <div className="max-w-sm text-2xl font-medium capitalize ">
              razer kraken edt gaming headset quartz
            </div>
            <div className="flex flex-col mb-4 space-y-3 text-center md:text-left">
              <p className="line-through"> $799</p>
              <p className="text-5xl font-bold">$599</p>
              <p className="text-sm font-light text-gray-400 capitalize">
                this offer is valid until april 3rd or as long as stock lasts!
              </p>
            </div>
            <div className="group rounded-lg ">
              <button
                className="w-full bg-blue-700 text-white border-b-8 rounded-lg
               border-b-blue-700 group-hover:border-t-8 group-hover:border-b-0 group-hover:bg-blue-700 group-hover:border-t-blue-700 group-hover:shadow-lg duration-200 transition-all"
              >
                <div className=" duration-150 px-8 py-4 bg-blue-500 rounded-lg group-hover:bg-blue-700">
                  Add to cart
                </div>
              </button>
            </div>
            <div className="flex items-center space-x-3 group">
              <div className="w-3 h-3 bg-green-400 rounded-full group-hover:animate-ping "></div>
              <div className="text-sm "> 50+ pcs.in stock</div>
            </div>
            <div className="flex flex-col space-y-4 md:space-y-0 md:space-x-4 md:flex-row">
              <button className="flex items-center justify-center py-3 px-5 space-x-3 border-2 border-gray-300 rounded-lg shadow-sm hover:bg-opacity-30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-150">
                <img src="assets/w.jpg" className="w-8 h-8" />
                <span className="">Add to cart</span>
              </button>
              <button className="flex items-center justify-center py-3 px-5 space-x-3 border-2 border-gray-300 rounded-lg shadow-sm hover:bg-opacity-30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-150">
                <img
                  src="assets/Basic_Elements__2825_29.jpg"
                  className="w-8 h-8"
                />
                <span className="">Add to wishlist</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
