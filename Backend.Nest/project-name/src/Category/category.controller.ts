import { Body, Controller, Get, NotFoundException, Param, Post } from '@nestjs/common';
import { ICategory } from './interface/Category.interface';
import { CategoryService } from './category.service';
import { CreateCategory } from './DTO/CreateCategory.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('category')
@Controller('category')
export class CategoryController 
{   constructor(private readonly CategoryService:CategoryService) {}
    @Post()
     Create(@Body()CreateCategory: CreateCategory): Promise<ICategory>{
        return this.CategoryService.CreateCategory(CreateCategory);
    }

    @Get()
     getall(): Promise<ICategory[]>
     {
        return this.CategoryService.getallCategory()
    }

    @Get(':id')
     async getById(@Param('id') id: string): Promise<ICategory>
     {
        const category = await this.CategoryService.getById(id);
        if(!category) 
            {
                throw new NotFoundException ('Category not found');
            } 
        return category;
    }
}
