import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose"
@Schema()
export class Category {
    @Prop({required: true}) //decorateur de name
    name: string
    @Prop()
    description?: string
}
export const CategorySchema = SchemaFactory.createForClass(Category); // changement Catgeory Class > Schema