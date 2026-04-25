import { Body, Controller, Post } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { CreateCustomerDto } from './dtos/create-customer.dto';

@ApiTags('Customer')
@Controller('customers')
export class CustomersController {

    constructor(private readonly customerService: CustomersService) { }

    @ApiOperation({ summary: 'Endpoint para la creacion de un cliente'})
    @ApiResponse({ status: 200, example: {}})
    @Post('')
    async create(@Body() createCustomerDto: CreateCustomerDto) {
        return this.customerService.create(createCustomerDto);
    }
}
