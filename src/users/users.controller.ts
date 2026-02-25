import { Controller, Get, Post, Body } from '@nestjs/common';
import { UsersService } from './users.service';
import { createUserSchema, type CreateUserDto } from './dto/create-user.dto';
import { ZodValidationPipe } from '../pipes/zod-validation.pipe';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  findAll(): object[] {
    return this.usersService.findAll();
  }

  @Post()
  create(@Body(new ZodValidationPipe(createUserSchema)) dto: CreateUserDto): CreateUserDto {
    return this.usersService.create(dto);
  }
}
