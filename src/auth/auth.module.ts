import { Module } from '@nestjs/common';
import { JwtStrategy } from './strategies/jwt.strategy';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { CustomersService } from 'src/customers/customers.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CustomerEntity } from 'src/database/entities/customer.entity';

@Module({
    imports: [PassportModule, JwtModule.register({
        secret: process.env.JWT_SECRET,
        signOptions: {expiresIn: '1h'}
    }), TypeOrmModule.forFeature([CustomerEntity])],
    providers: [JwtStrategy, CustomersService],
    controllers: [AuthController]
})
export class AuthModule {}
