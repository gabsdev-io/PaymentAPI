import { Body, Controller, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { LoginDto } from './dtos/login.dto';
import { CustomersService } from 'src/customers/customers.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Controller('auth')
export class AuthController {
    constructor(private jwtService: JwtService, private customerService: CustomersService) { }
    
    async login(@Body() loginDto: LoginDto) {
        const user = await this.customerService.findOneByEmail(loginDto.email);
        if (!user) throw new NotFoundException("Cliente no existe");
        const compare = await bcrypt.compare(loginDto.password, user.password);
        if (!compare) throw new UnauthorizedException("Cliente no autenticado")

        const payload = { sub: user.id, email: user.email };
        return { access_token: this.jwtService.sign(payload) }
    }
}
