import { UserServicePort } from '../../ports/inbound/user-service.port';
import { User } from '../../domain/user.entity';

export class UserController {
  constructor(private readonly userService: UserServicePort) {}

  async getAllUsers(): Promise<User[]> {
    return await this.userService.getUsers();
  }

  async getUserById(id: number): Promise<User | null> {
    return await this.userService.getUserById(id);
  }
}
