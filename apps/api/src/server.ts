import { app } from './app.js';
import { env } from './config/env.js';
import { initUserRepository } from './repositories/user.repository.js';

await initUserRepository();

app.listen(env.PORT, () => {
  console.log(`⚡ API escuchando en http://localhost:${env.PORT}/api/v1`);
});