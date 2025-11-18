import {DefaultCrudRepository} from '@loopback/repository';
import {LeaveRequest} from '../models/leave-request.model';
import {inject} from '@loopback/core';
import {juggler} from '@loopback/repository';

export class LeaveRequestRepository extends DefaultCrudRepository<
  LeaveRequest,
  typeof LeaveRequest.prototype.id
> {
  constructor(
    @inject('datasources.memory') dataSource: juggler.DataSource
  ) {
    super(LeaveRequest, dataSource);
  }
}
