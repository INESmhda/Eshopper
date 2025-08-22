import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsOptional, IsString } from "class-validator";


export class CreateCategory {
    @ApiProperty({description:"name of Category"})
    @IsNotEmpty()
    @IsString()
    name: string;
    @ApiProperty({description:"description of Category"})
    @IsString()
    @IsOptional()
    description: string;

}