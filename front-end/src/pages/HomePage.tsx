import { Link } from "react-router-dom";

const HomePage = () => {
    return (
        <div className="flex justify-center items-center w-screen h-screen">
            <div className="flex flex-col justify-center items-center w-1/2 h-1/2 bg-amber-50 rounded-3xl p-6">
                <h1 className="text-gray-800 font-bold text-6xl mb-10">Short URL</h1>
                <Link to={"/create-url"} className="flex justify-evenly items-center w-2/3 h-30 rounded-2xl border-2 border-zinc-400 border-dashed">
                    <div className="h-full w-1/4 flex justify-center items-center border-r-2 border-zinc-400 border-dashed">
                        <p className="text-8xl font-light text-zinc-400">+</p>
                    </div>
                    <div className="h-full w-3/4 flex justify-center items-center">
                        <p className="text-zinc-400 text-4xl">Create New URL</p>
                    </div>
                </Link>
            </div>
        </div>
    )
}

export default HomePage;