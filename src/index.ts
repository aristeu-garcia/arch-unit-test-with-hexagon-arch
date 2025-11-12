import { UserRepositoryAdapter } from './users/adapters/outbound/user-repository.adapter';
import { UserService } from './users/application/user.service';
import { UserController } from './users/adapters/inbound/user.controller';

const userRepository = new UserRepositoryAdapter();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

async function main() {
  const users = await userController.getAllUsers();
  console.log('All users:', users);

  const user = await userController.getUserById(1);
  console.log('User with ID 1:', user);
}

main().catch(console.error);
