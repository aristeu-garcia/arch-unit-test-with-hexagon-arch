import { User } from '../../domain/user.entity';

export interface UserServicePort {
  getUsers(): Promise<User[]>;
  getUserById(id: number): Promise<User | null>;
  createUser(user: User): Promise<User>;
  deleteUser(id: number): Promise<void>;
}
