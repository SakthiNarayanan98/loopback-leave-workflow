import {juggler} from '@loopback/repository';

const config = {
  name: 'memory',
  connector: 'memory'
};

export class MemoryDataSource extends juggler.DataSource {
  static dataSourceName = 'memory';
  constructor() {
    super(config);
  }
}
