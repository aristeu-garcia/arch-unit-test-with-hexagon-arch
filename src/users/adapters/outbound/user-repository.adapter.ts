import { UserService } from '../../application/user.service';
import { User } from '../../domain/user.entity';
import { UserServicePort } from '../../ports/inbound/user-service.port';
import { UserRepositoryPort } from '../../ports/outbound/user-repository.port';

export class UserRepositoryAdapter implements UserRepositoryPort {
  private users: User[] = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ];
  constructor (private readonly circularDependencyError : UserService){

  }
  
  async findAll(): Promise<User[]> {
    const users = this.circularDependencyError.getUsers();
    return Promise.resolve(this.users);
  }

  async findById(id: number): Promise<User | null> {

    const user = this.users.find(u => u.id === id);
    return Promise.resolve(user || null);
  }

  async save(user: User): Promise<User> {
    const existingIndex = this.users.findIndex(u => u.id === user.id);
    
    if (existingIndex >= 0) {
      this.users[existingIndex] = user;
    } else {
      this.users.push(user);
    }
    
    return Promise.resolve(user);
  }

  async delete(id: number): Promise<void> {
    this.users = this.users.filter(u => u.id !== id);
    return Promise.resolve();
  }
}
