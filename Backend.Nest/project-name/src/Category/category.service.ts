import { Injectable, NotFoundException } from '@nestjs/common';
import { Model} from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { ICategory } from './interface/Category.interface';
import { CreateCategory } from './DTO/CreateCategory.dto';


@Injectable()
export class CategoryService 
{ 
    constructor (
        @InjectModel("Category")private CategoryModel: Model<ICategory>){}
    async CreateCategory (CreateCategory:CreateCategory):Promise <ICategory>
        {
            const newCategory = await new this.CategoryModel(CreateCategory)
            return newCategory.save()

        }
    async getallCategory(): Promise <ICategory[]> //Type de retour
        {
            const CategoryData = await this.CategoryModel.find()
            if(!CategoryData) {
                throw new NotFoundException("Category not found")
            }
            return CategoryData

        }
    async getById(id: string): Promise<ICategory | null> {
  return this.CategoryModel.findById(id).exec();
}
}
