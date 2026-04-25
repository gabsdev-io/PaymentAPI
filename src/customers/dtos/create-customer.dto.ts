import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsString, Min } from "class-validator";

export class CreateCustomerDto {
    @ApiProperty()
    @IsString()
    @Min(4)
    @IsNotEmpty()
    name!: string;

    @ApiProperty()
    @IsEmail()
    @IsNotEmpty()
    email!: string;

    @ApiProperty()
    password!: string;
}