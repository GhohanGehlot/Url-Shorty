import Url, { Iurl } from "@/models/Url";
import connectDB from "@/config/db";
export default class UrlRepository {
    private urlModel;
    constructor(){
        connectDB();
        this.urlModel = Url;;
    }


    async getUrlById(id : string) : Promise<Iurl | null>{
        return await this.urlModel.findById(id).lean();
    }

    async getUrlByShortUrl(shortUrl : string) : Promise<Iurl | null>{
        return await this.urlModel.findOne({shortUrl}).lean();

    }
    async getUrlByOriginalUrl(originalUrl : string) : Promise<Iurl | null>{
        return await this.urlModel.findOne({originalUrl}).lean();
   }

   async getAllUrls() : Promise<Iurl | null> {
    return this.urlModel.find().lean()
   }

   async deleteUrl(id : string) : Promise<Iurl | null>{
        return await this.urlModel.findByIdAndDelete(id).lean();
    }

    async createUrl(originalUrl : string, shortUrl: string) : Promise<Iurl>{
        return await this.urlModel.create({shortUrl , originalUrl});
    }




}