import { Document } from "mongoose";

export interface ICategory extends Document
{
    readonly name: String
    readonly description: string
}