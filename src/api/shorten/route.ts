import { URLShortnerService } from "@/services/UrlShortnerService";
import { NextResponse } from "next/server";

export async function POST(request:Request) {
    const {originalUrl} = await request.json();

    const shortnerService = new URLShortnerService();
    const shortUrl = await shortnerService.shortenUrl(originalUrl);
    return NextResponse.json({shortUrl} , {status: 201});
}

export async function   GET() {
     const shortnerService = new URLShortnerService();
    const response = await shortnerService.getAllUrls();
    return NextResponse.json({response})

    
}