import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
  findAll(): object[] {
    return [
      {
        id: 1,
        name: 'foo',
      }
    ];
  }
}
