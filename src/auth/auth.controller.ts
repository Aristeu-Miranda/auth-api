import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import type { SignInDto, SignUpDto } from './dtos/auth';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {

    constructor(private authService: AuthService) { }

    @Post('signup')
    async signup(@Body() body: SignUpDto) {
        return this.authService.signup(body);
    }

    @Post('signin')
    async signin(@Body() body: SignInDto) {
        return this.authService.signin(body);
    }

    //rota para verificar se o usuario está autenticado
    @UseGuards(AuthGuard)
    @Get('me')
    async me(@Req() req: Request) {
        return req['user'];
    }
}
