import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { PaymentEntity } from 'src/database/entities/payment.entity';
import { Repository } from 'typeorm';
import { CreatePaymentDto } from './dtos/create-payment.dto';
import { CustomerEntity } from 'src/database/entities/customer.entity';
import { v7 as uuid} from 'uuid';

@Injectable()
export class PaymentsService {
    constructor(@InjectRepository(CustomerEntity) private customerRepo: Repository<CustomerEntity>, @InjectRepository(PaymentEntity) private paymentRepo: Repository<PaymentEntity>) {

    }

    async create(createPaymentDto: CreatePaymentDto) {
        const { customer_id, reference } = createPaymentDto;

        const customer = await this.customerRepo.findOne({ where: { id: customer_id, is_enabled: true } });
        if (!customer) throw new NotFoundException("Cliente no existe en la base");

        const exists = await this.paymentRepo.exists({ where: { reference: reference } });
        if (exists) throw new ConflictException("Esta referencia ya existe");

        createPaymentDto.hash = uuid();        
        return this.paymentRepo.create(createPaymentDto);
    }

    async findPaymentsByCustomer(id: number, page: number = 1, limit: number = 10) {
        const customer = await this.customerRepo.findOne({ where: { id, is_enabled: true } });
        if (!customer) throw new NotFoundException("Cliente no existe en la base");

        const skip = Number(page - 1) * limit; 
        const [total, items] = await this.paymentRepo.findAndCount({
            where: {
                customer_id: id,
            },
            skip: skip,
            take: limit
        });

        return {
            total,
            data: items,
            page: page,
        }
    }

    async getStatus(hash: string) {
        const payment = await this.paymentRepo.findOne({ where: {
           hash 
        }})

        if(!payment) throw new NotFoundException("Pago no encontrado")
        return payment;
    }
}
