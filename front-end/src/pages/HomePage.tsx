import { Link } from "react-router-dom";

const HomePage = () => {
    return (
        <div className="flex justify-center items-center w-screen h-screen">
            <div className="flex flex-col justify-center items-center w-1/2 h-1/2 bg-amber-50 rounded-3xl p-6">
                <img className="h-50 w-50" src="../../public/short-url.png" />
                <h1 className="text-gray-800 font-bold text-6xl mb-10">Short URL</h1>
                <Link to={"/create-url"} className="flex justify-evenly items-center w-2/3 h-30 rounded-2xl border-2 border-zinc-400 hover:border-zinc-600 border-dashed">
                    <div className="h-full w-1/4 flex justify-center items-center border-r-2 border-zinc-400 hover:border-zinc-600 border-dashed">
                        <p className="text-8xl font-light text-zinc-400 hover:text-zinc-600">+</p>
                    </div>
                    <div className="h-full w-3/4 flex justify-center items-center">
                        <p className="text-zinc-400 hover:text-zinc-600 text-4xl">Paste a long URL to shorten</p>
                    </div>
                </Link>
                <Link
                    to="/history-url"
                    className="mt-10 inline-flex items-center justify-center rounded-2xl bg-blue-600 text-white hover:bg-blue-800 transition-colors duration-200 w-1/2 md:w-1/3 h-16 focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                    <span className="font-bold text-2xl">History</span>
                </Link>
            </div>
        </div>
    )
}

export default HomePage;