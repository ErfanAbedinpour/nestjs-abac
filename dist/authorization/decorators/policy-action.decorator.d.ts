import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';
export declare const POLICY_ACTION_KEY = "policy_action";
export declare const POLICY_SUBJECT_KEY = "policy_subject";
export declare const PolicyAction: (action: Action, subject: Subject) => (target: object, key?: string | symbol, descriptor?: PropertyDescriptor) => void;
