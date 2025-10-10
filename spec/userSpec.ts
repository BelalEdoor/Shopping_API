import { createUser, authenticate, getUserById } from '../src/models/user';
describe('user model (placeholder tests)', ()=> {
  it('creates and authenticates a user', async ()=> {
    // For test sandbox, ensure DB is set and migrations run.
    const u = await createUser({email:'test@example.com', password:'pass123', name:'Test'});
    expect(u.email).toBe('test@example.com');
    const a = await authenticate('test@example.com','pass123');
    expect(a.email).toBe('test@example.com');
    const g = await getUserById(u.id);
    expect(g.email).toBe('test@example.com');
  }, 10000);
});
