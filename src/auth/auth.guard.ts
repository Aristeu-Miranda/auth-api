//guard para verificar se o usuario está autenticado

import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { jwtConstants } from './constants';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        //pegando o token do header
        const request = context.switchToHttp().getRequest();
        const token = this.extractTokenFromHeader(request);

        //se o token não for encontrado, lança um erro
        if (!token) {
            throw new UnauthorizedException();
        }

        //verificando se o token é valido
        try {
            const payload = await this.jwtService.verifyAsync(token, {
                secret: jwtConstants.secret,
            });
            request['user'] = payload;
            return true;
        } catch (error) {
            throw new UnauthorizedException();
        }
    }

    //função para extrair o token do header
    private extractTokenFromHeader(request: Request): string | undefined {
        const [type, token] = request.headers['authorization']?.split(' ') ?? [];
        return type === 'Bearer' ? token : undefined;
    }
}
