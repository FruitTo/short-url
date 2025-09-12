import "../App.css"
import { useState } from "react";
import { Link } from "react-router-dom";
import { useCopyToClipboard } from "../hook/Copy";

const CreateURL = () => {
    const { copy, isCopied } = useCopyToClipboard();
    const [url, setURL] = useState("");
    const [shortURL, setShortURL] = useState("");
    const [qrCodeUrl, setQrCodeUrl] = useState("");

    const shortenURL = async () => {
        try {
            if (url != "") {
                const response = await fetch("http://34.134.164.246:3000/short-url", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ fullURL: url }),
                });
                const { shortURL, qrCodeUrl } = await response.json();
                setShortURL(shortURL);
                setQrCodeUrl(qrCodeUrl);
            } else {
                alert("Please put your url.")
            }
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="flex justify-center items-center w-screen h-screen">
            <div className="flex flex-col items-center w-1/2 h-auto bg-amber-50 rounded-3xl p-6">
                <div className="flex w-full justify-end " >
                    <Link to={"/"} className="flex justify-center items-center mr-10 bg-green-400 hover:bg-green-700 h-10 w-1/10 font-bold rounded-3xl">
                        <p>Back</p>
                    </Link>
                </div>
                <Link to={"/"} className="flex">
                    <img className="h-50 w-50" src="../../public/short-url.png" />
                </Link>
                <h1 className="text-gray-800 font-bold text-6xl mb-10">Create a short URL</h1>
                <div className="w-7/10 h-15 flex mb-10">
                    <input onChange={(e) => { setURL(e.target.value) }} className="text-2xl border-2 border-zinc-400  w-9/10 text-zinc-950 p-2 placeholder-zinc-400" placeholder="Paste your URL here." type="text" />
                    <button className="bg-green-400 hover:bg-green-700 cursor-pointer  w-1/10 font-bold" onClick={shortenURL}>Enter</button>
                </div>
                {shortURL && qrCodeUrl && (
                    <>
                        <div className="w-7/10 h-15 flex">
                            <input disabled value={shortURL} className="text-2xl border-2 border-zinc-400 w-9/10 text-zinc-500 p-2 bg-zinc-100 placeholder-zinc-400" type="text" />
                            <button
                                className="bg-green-400 hover:bg-green-700 cursor-pointer w-1/10 font-bold"
                                onClick={() => copy(shortURL)}
                            >
                                {isCopied ? "Copied!" : "Copy Link"}
                            </button>
                        </div>

                        <div className="w-4/5 flex m-5 items-center justify-center">
                            <img src={qrCodeUrl || undefined} alt="QR Code" className="mr-4 w-3/10 border-2 border-gray-400 rounded-lg" />
                        </div>
                    </>
                )}
            </div>
        </div>
    )
}

export default CreateURL;