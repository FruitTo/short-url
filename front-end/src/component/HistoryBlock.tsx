import { useState, useEffect } from "react";
import { useCopyToClipboard } from "../hook/Copy";

type HistoryBlockProps = {
    id: string
    created_at: string;
    shortUrl: string;
    qrCodeUrl: string;
    clicked: number;
};

const HistoryBlock = ({ id, created_at, shortUrl, qrCodeUrl, clicked }: HistoryBlockProps) => {
    const { copy } = useCopyToClipboard();
    const [del, setDel] = useState(false);
    const path = "http://34.134.164.246:3000/delete/" + id;
    useEffect(() => {
        const deleteUrl = async () => {
            if (!del) return;
            try {
                await fetch(path, { method: "DELETE" });
            } catch (error) {
                console.log(error);
            }
        }

        deleteUrl()
    }, [del, path]);
    if (del) return null;
    return (
        <div className="flex flex-col justify-center items-center w-3/10 bg-amber-50 rounded-3xl p-6">
            <div className="self-end mb-2">
                <button onClick={() => setDel(true)} className="cursor-pointer px-3 py-1 rounded-full bg-red-500 hover:bg-red-700 text-white">
                    Delete
                </button>
            </div>
            <img src={qrCodeUrl} alt="QR Code" className="w-50 h-50 mb-4" />
            <p className="text-gray-700 text-2xl mb-2">ID: {id}</p>
            <div className="flex flex-col text-1xl">
                <p className="text-gray-700 mb-1">Date: {created_at}</p>
                <p
                    className="text-blue-600 mb-1 cursor-pointer transition-colors"
                    onClick={ (e) => (copy(shortUrl), e.currentTarget.classList.replace('text-blue-600', 'text-green-600'))}
                >
                    Short URL: {shortUrl}
                </p>

                <p className="text-gray-500 mb-1">Clicked: {clicked}</p>
            </div>
        </div>
    );
};

export default HistoryBlock;
