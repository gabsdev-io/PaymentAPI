import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CustomerEntity } from 'src/database/entities/customer.entity';
import { Repository } from 'typeorm';
import { CreateCustomerDto } from './dtos/create-customer.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CustomersService {

    constructor(@InjectRepository(CustomerEntity) private readonly customerRepo: Repository<CustomerEntity>) { }
    async create(createCustomerDto: CreateCustomerDto) {
        const exists = await this.customerRepo.exists({ where: { email: createCustomerDto.email } });
        if (exists) throw new ConflictException("Cliente duplicado");

        const hashedPassword = await bcrypt.hash(createCustomerDto.password, 10);
        createCustomerDto.password = hashedPassword;

        const customer = this.customerRepo.create(createCustomerDto);

        return this.customerRepo.findOne({
            where: { id: customer.id },
            select: ['name', 'email', 'created_at']
        })
    }

    async findOneByEmail(email: string) {
        return this.customerRepo.findOne({ where: { email, is_enabled: true } });
    }
}
