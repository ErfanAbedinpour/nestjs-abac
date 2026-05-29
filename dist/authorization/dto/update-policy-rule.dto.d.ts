import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';
export declare class UpdatePolicyRuleDto {
    name?: string;
    action?: Action;
    subject?: Subject;
    conditions?: Record<string, unknown>;
    isActive?: boolean;
}
