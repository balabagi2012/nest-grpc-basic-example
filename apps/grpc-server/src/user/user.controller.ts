import { Controller } from "@nestjs/common";
import { GrpcMethod } from "@nestjs/microservices";
@Controller('user')

export class UserController {
    @GrpcMethod('UserService', 'GetUser')
    getUser(data: { id: string }) {
        return {
            id: data.id,
            name: 'Leo',
            email: 'leo@example.com',
        };
    }
}
