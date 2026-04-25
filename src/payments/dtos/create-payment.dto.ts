import { ApiProperty } from '@nestjs/swagger';
import { IsAlphanumeric, IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreatePaymentDto {
    @ApiProperty()
    @IsNumber()
    @IsNotEmpty()
    customer_id!: number;

    @ApiProperty()
    @IsNumber()
    @Min(1)
    amount!: number;

    hash?: string;

    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    @IsAlphanumeric()
    reference!: string;
}