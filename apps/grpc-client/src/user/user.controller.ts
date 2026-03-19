import { Controller, Get, Param } from '@nestjs/common';
import { GetUserParamsDto, UserResponseDto } from './dtos';
import { UserService } from './user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get(':id')
  async getUser(@Param() params: GetUserParamsDto): Promise<UserResponseDto> {
    return this.userService.getUser(params);
  }
}
