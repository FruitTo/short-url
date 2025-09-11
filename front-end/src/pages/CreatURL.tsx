import "../App.css"
import { useState } from "react";

const CreateURL = () => {
    const [url, setURL] = useState("");
    const [shortURL, setShortURL] = useState("");       // <- เก็บ short url
    const [qrCodeUrl, setQrCodeUrl] = useState("");

    const shortenURL = async () => {
        try {
            const response = await fetch("http://localhost:3000/short-url", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ fullURL: url }),
            });
            const { shortURL, qrCodeUrl } = await response.json();
            setShortURL(shortURL);
            console.log(qrCodeUrl);
            setQrCodeUrl(qrCodeUrl);
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="flex justify-center items-center w-screen h-screen">
            <div className="flex flex-col justify-center items-center w-1/2 h-1/2 bg-amber-50 rounded-3xl p-6">
                <h1 className="text-gray-800 font-bold text-6xl mb-10">Create your short URL</h1>
                <div className="w-4/5 h-1/10 flex">
                    <input onChange={(e) => { setURL(e.target.value) }} className="border-2 border-zinc-400 h-full w-9/10 text-zinc-950 p-2 placeholder-zinc-400" placeholder="Put your URL here." type="text" />
                    <button className="bg-green-400 h-full w-1/10 font-bold" onClick={shortenURL}>Enter</button>
                </div>
                <div className="w-4/5 h-4/10 flex mt-5 items-center">
                    <img src={qrCodeUrl || undefined} alt="QR Code" className="mr-4 w-3/10 h-full border-2 border-gray-400 rounded-lg object-contain"/>
                    <input disabled value={shortURL} className="border-2 border-zinc-400 h-3/10 w-6/10 text-zinc-700 p-2 placeholder-zinc-400" placeholder="Put your URL here." type="text" />
                    <button className="bg-green-400 h-3/10 w-1/10 font-bold" onClick={() => navigator.clipboard.writeText(shortURL)} >Copy</button>
                </div>
            </div>
        </div>
    )
}

export default CreateURL;