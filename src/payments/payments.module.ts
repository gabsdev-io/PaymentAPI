import { Module } from '@nestjs/common';
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentEntity } from 'src/database/entities/payment.entity';
import { CustomerEntity } from 'src/database/entities/customer.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PaymentEntity, CustomerEntity])],
  controllers: [PaymentsController],
  providers: [PaymentsService]
})
export class PaymentsModule {}
