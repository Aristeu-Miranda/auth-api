import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../../generated/prisma';

//extendendo a classe PrismaClient para que possamos usar os metodos do prisma
// implementando a interface OnModuleInit para que o prisma seja inicializado quando o modulo for iniciado

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
    async onModuleInit() {
        await this.$connect(); //esperando a conexão com o banco de dados
    }
}