import { projectFiles, metrics } from 'archunit';

describe('Architecture Tests', () => {
  it('should not have circular dependencies', async () => {
    const rule = projectFiles().inFolder('src/**').should().haveNoCycles();
    await expect(rule).toPassAsync();
  });

  it('should not have circular dependencies in users module', async () => {
    const rule = projectFiles().inFolder('src/users/**').should().haveNoCycles();
    await expect(rule).toPassAsync();
  });

  it('adapters should NOT import from application layer', async () => {
    const rule = projectFiles()
      .inFolder('src/users/adapters/**')
      .shouldNot()
      .dependOnFiles()
      .inFolder('src/users/application/**');
    await expect(rule).toPassAsync();
  });

});