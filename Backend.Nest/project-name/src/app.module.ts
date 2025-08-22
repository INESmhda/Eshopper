import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductController } from './Product/product.controller';
import { ProductService } from './Product/product.service';
import { ProductModule } from './Product/product.module';
import { CategoryModule  } from './Category/category.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: 
  [
    MongooseModule.forRoot('mongodb://localhost:27017/mabase'),
    CategoryModule, 
    ProductModule
  ],
  controllers: [AppController, ProductController],
  providers: [AppService, ProductService],
})
export class AppModule {}
