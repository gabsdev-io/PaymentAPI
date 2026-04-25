import { Body, Controller, Get, Param, Post, Query, UseGuards, ValidationPipe } from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { CreatePaymentDto } from './dtos/create-payment.dto';
import { PaymentsService } from './payments.service';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {

    constructor(private readonly paymentService: PaymentsService) {}
    /*
    * Registrar un pago, listar pago de clientes, consultar el estado de un pago
    */

    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({summary: 'Endpoint para crear un pago'})
    @Post('')
    async create(@Body() createPaymentDto: CreatePaymentDto) {
        return this.paymentService.create(createPaymentDto);
    }

    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({ summary: 'Endpoint para ver pagos de un cliente'})
    @Get('customers/:id')
    async findPayments(@Param('id') id: number, @Query('page') page: number, @Query('limit') limit: number) {
        return this.paymentService.findPaymentsByCustomer(id, page, limit);
    }


    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({ summary: 'Endpoint para chequear el estado de un pago'})
    @Get('status/:id') 
    async getStatus(@Param('hash') hash: string) {
        return this.paymentService.getStatus(hash)
    }
}
