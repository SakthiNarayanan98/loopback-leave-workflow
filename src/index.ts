import {LoopbackLeaveWorkflowApplication} from './application';
import {ApplicationConfig} from '@loopback/core';

export async function main(options: ApplicationConfig = {}) {
  const app = new LoopbackLeaveWorkflowApplication(options);
  await app.boot();
  await app.start();

  const url = app.restServer.url;
  console.log(`Server is running at ${url}`);
  return app;
}

if (require.main === module) {
  main().catch(err => {
    console.error('Cannot start the application.', err);
    process.exit(1);
  });
}
