import { ConfigurableModuleBuilder, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PaymentsModule } from './payments/payments.module';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseConfig } from './database/config/database.config';
import { CustomersModule } from './customers/customers.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
        ConfigModule.forRoot({ envFilePath: '.env', isGlobal: true }), 
    TypeOrmModule.forRootAsync({ useClass: DatabaseConfig }), CustomersModule, 
    AuthModule,
    PaymentsModule, 
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
