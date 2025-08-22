import { Module } from '@nestjs/common';
import { Mongoose } from 'mongoose';
import { CategoryController } from './category.controller';
import { CategoryService } from './category.service';
import { CategorySchema } from './entity/Category.entity';
import { MongooseModule } from '@nestjs/mongoose';

@Module
({

    imports:  [MongooseModule.forFeature([{name: "Category", schema: CategorySchema}])],
    controllers: [CategoryController],
    providers: [CategoryService]
})
export class CategoryModule {}
