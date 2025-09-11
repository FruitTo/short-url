import { Link } from "react-router-dom";

const HomePage = () => {
    return (
        <div className="flex justify-center items-center w-screen h-screen">
            <div className="flex flex-col justify-center items-center w-1/2 h-1/2 bg-amber-50 rounded-3xl p-6">
               <img className="h-4/10 w-2/10" src="../../public/short-url.png" alt="" /> 
                <h1 className="text-gray-800 font-bold text-6xl mb-10">Short URL</h1>
                <Link to={"/create-url"} className="flex justify-evenly items-center w-2/3 h-30 rounded-2xl border-2 border-zinc-400 hover:border-zinc-600 border-dashed">
                    <div className="h-full w-1/4 flex justify-center items-center border-r-2 border-zinc-400 hover:border-zinc-600 border-dashed">
                        <p className="text-8xl font-light text-zinc-400 hover:text-zinc-600">+</p>
                    </div>
                    <div className="h-full w-3/4 flex justify-center items-center">
                        <p className="text-zinc-400 hover:text-zinc-600 text-4xl">Create New URL</p>
                    </div>
                </Link>
                <Link to={"/history-url"} className="flex mt-10 justify-center items-center rounded-2xl bg-green-400 hover:bg-green-700 w-1/3 h-1/6">
                    <p className="font-bold text-2xl">History</p>
                </Link>
            </div>
        </div>
    )
}

export default HomePage;