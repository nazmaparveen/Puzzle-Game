import { Controller, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
// import { CreateUserDto } from './dto/create-user.dto';
import { ApiTags, ApiCreatedResponse } from '@nestjs/swagger';
import { CreateUserDto } from './dto/create-user.dto';
// import { CreateUserDto } from './users/dto/create-user.dto';

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Post('register')
  @ApiCreatedResponse({ description: 'Register a new user' })
  async register(@Body() dto: CreateUserDto) {
    const user = await this.usersService.create(dto.email, dto.username, dto.password);
    return { user };
  }
}
