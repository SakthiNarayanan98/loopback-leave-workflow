import {Entity, model, property} from '@loopback/repository';

@model()
export class LeaveRequest extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
  })
  employeeId?: string;

  @property({
    type: 'string',
  })
  status?: string; // PENDING, MANAGER_APPROVAL, HR_APPROVAL, APPROVED

  @property({
    type: 'string'
  })
  reason?: string;

  constructor(data?: Partial<LeaveRequest>) {
    super(data);
  }
}
