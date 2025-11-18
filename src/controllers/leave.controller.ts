import {repository} from '@loopback/repository';
import {post, get, patch, requestBody, param} from '@loopback/rest';
import {LeaveRequest} from '../models/leave-request.model';
import {WorkflowService} from '../services/workflow.service';
import {LeaveRequestRepository} from '../repositories/leave-request.repository';
import { inject } from '@loopback/core';

export class LeaveController {
  constructor(
    @repository(LeaveRequestRepository)
    public leaveRepo: LeaveRequestRepository,
    @inject('services.WorkflowService')
    public workflowService: WorkflowService,
  ) {}

  // Create Leave Request
  @post('/leave')
  async createLeave(
    @requestBody() data: Partial<LeaveRequest>
  ) {
    const initial = this.workflowService.getInitialStatus();

    data.status = initial;

    return this.leaveRepo.create(data);
  }

  // Get all leave requests
  @get('/leave')
  async getLeaves() {
    return this.leaveRepo.find();
  }

  // Approve
  @patch('/leave/{id}/approve')
  async approve(
    @param.path.number('id') id: number,
    @requestBody() body: {role: string}
  ) {
    const leave = await this.leaveRepo.findById(id);
    const {role} = body;

    // Role permission check
    if (!this.workflowService.canUserApprove(leave.status!, role)) {
      throw new Error('You are not allowed to approve this stage!');
    }

    // Get next stage
    const nextStatus = this.workflowService.getNextStatus(leave.status!);

    if (!nextStatus) {
      throw new Error('No further approval required.');
    }

    leave.status = nextStatus;

    await this.leaveRepo.updateById(id, leave);

     // Return updated record
    return this.leaveRepo.findById(id);
  }
}
