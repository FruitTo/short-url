import HistoryBlock from "../component/HistoryBlock";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
const History = () => {
    type history = {
        id: string;
        created_at: string;
        short_url: string;
        qrcode_url: string;
        clicked: number;
    };

    const [historyArr, setHistoryArr] = useState<history[]>([])
    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await fetch("http://34.134.164.246:3000/history");
                const rows = await response.json();
                setHistoryArr(rows);
            } catch (error) {
                console.error(error);
            }
        };

        fetchHistory();
    }, [])

    return (
        <div className="flex justify-center items-center flex-col m-5 gap-5">
            <div className="w-full h-full mt-5 flex justify-end">
                <Link to={"/"} className=" flex justify-center items-center mr-10 bg-green-400 hover:bg-green-700 h-10 w-1/10 font-bold rounded-3xl">
                    <p>Back</p>
                </Link>
            </div>
            {historyArr.map((e) => (
                <HistoryBlock
                    id={e.id}
                    created_at={e.created_at}
                    shortUrl={e.short_url}
                    qrCodeUrl={e.qrcode_url}
                    clicked={e.clicked}
                />
            ))}
        </div>
    )
}

export default History;