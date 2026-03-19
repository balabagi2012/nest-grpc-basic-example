import { Inject, Injectable, OnModuleInit } from '@nestjs/common';
import type { ClientGrpc } from '@nestjs/microservices';
import { GetUserParamType, GetUserResponse, UserGrpcService } from './types';



@Injectable()
export class UserService implements OnModuleInit {
    private userGrpcService!: UserGrpcService;

    constructor(
        @Inject('USER_PACKAGE') private readonly client: ClientGrpc,
    ) { }

    onModuleInit() {
        this.userGrpcService =
            this.client.getService<UserGrpcService>('UserService');
    }

    async getUser(params: GetUserParamType): Promise<GetUserResponse> {
        return this.userGrpcService.GetUser(params);
    }
}
