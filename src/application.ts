import {BootMixin} from '@loopback/boot';
import {ApplicationConfig, BindingScope} from '@loopback/core';
import {RepositoryMixin} from '@loopback/repository';
import {RestApplication} from '@loopback/rest';
import {ServiceMixin} from '@loopback/service-proxy';
import {WorkflowService} from './services/workflow.service';
import { MemoryDataSource } from './datasources/db.datasource';

export class LoopbackLeaveWorkflowApplication extends BootMixin(
  ServiceMixin(RepositoryMixin(RestApplication)),
) {
  constructor(options: ApplicationConfig = {}) {
    super(options);

    // Set up default home page
    this.static('/', './public');

    // Bind MemoryDataSource to context
    this.bind('datasources.memory').toClass(MemoryDataSource);


    // Bind WorkflowService to the application context
    this.bind('services.WorkflowService')
      .toClass(WorkflowService)
      .inScope(BindingScope.SINGLETON);

    // Customize REST server configuration here
    this.projectRoot = __dirname;
  }
}

// Optional: If you want to run with ts-node directly
if (require.main === module) {
  const app = new LoopbackLeaveWorkflowApplication();
  app.start().then(() => {
    console.log(`Server is running at http://localhost:3000`);
  });
}
