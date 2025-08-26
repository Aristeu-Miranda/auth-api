import { Injectable, UnauthorizedException } from '@nestjs/common';
import { SignInDto, SignUpDto } from './dtos/auth';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(private prismaService: PrismaService, private jwtService: JwtService) { }
    async signup(data: SignUpDto) {
        //verificando se o email já existe
        const userAlreadyExists = await this.prismaService.user.findUnique({
            where: {
                email: data.email,
            },
        });
        //se o usuario já existe, lança um erro
        if (userAlreadyExists) {
            throw new UnauthorizedException();
        }

        //criptografando a senha, 10 é o numero de saltos de criptografia, para não gerar uma senha igual para dois usuarios diferentes
        const hashedPassword = await bcrypt.hash(data.password, 10);

        //se o usuario não existe, cria um novo usuario
        const user = await this.prismaService.user.create({
            data: {
                ...data,
                password: hashedPassword,
            },
        });

        //retornando o usuario criado, porem não estamos retornando a senha
        return {
            id: user.id,
            email: user.email,
            name: user.name,
        };
    }

    async signin(data: SignInDto) {
        //verificando se o usuario existe
        const user = await this.prismaService.user.findUnique({
            where: {
                email: data.email,
            },
        });

        //se o usuario não existe, lança um erro
        if (!user) {
            throw new UnauthorizedException();
        }

        //verificando se a senha é valida
        const isPasswordValid = await bcrypt.compare(data.password, user.password);

        //se a senha não é valida, lança um erro
        if (!isPasswordValid) {
            throw new UnauthorizedException();
        }

        //gerando o token
        const accessToken = await this.jwtService.signAsync({
            id: user.id,
            email: user.email,
            name: user.name,
        });

        return {
            accessToken,
        };
    }
}
