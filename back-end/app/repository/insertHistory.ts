import dbConnect from "../config/dbConnect";

export default async function insertHistoryRepo(id: string, full_url:string, short_url: string, file_path: string, qrcode_url:string, create_at: string): Promise<void> {
    const client = await dbConnect();
    try {
        await client.query(
            "INSERT INTO history (id, full_url, short_url, file_path, qrcode_url, created_at) VALUES ($1, $2, $3, $4, $5, $6);",
            [id, full_url, short_url, file_path, qrcode_url, create_at],
        );
    }catch(error){
        console.log(error)
    }
}