import workflowConfig from '../../src/workflow.json';

export interface WorkflowStage {
  name: string;
  next: string | null;
  allowedRoles: string[];
}

export interface WorkflowConfig {
  initialStatus: string;
  stages: WorkflowStage[];
}
export class WorkflowService {
 workflow: WorkflowConfig = workflowConfig as WorkflowConfig;

  getInitialStatus() {
    return this.workflow.initialStatus;
  }

  getStage(status: string) {
    return this.workflow.stages.find((s: any) => s.name === status);
  }

  canUserApprove(status: string, userRole: string): boolean {
    const stage = this.getStage(status);
    if (!stage) return false;

    return stage.allowedRoles.includes(userRole);
  }

  getNextStatus(status: string): string | null {
    const stage = this.getStage(status);
    return stage?.next ?? null;
  }
}
