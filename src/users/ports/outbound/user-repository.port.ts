import { User } from '../../domain/user.entity';

export interface UserRepositoryPort {
  findAll(): Promise<User[]>;
  findById(id: number): Promise<User | null>;
  save(user: User): Promise<User>;
  delete(id: number): Promise<void>;
}
