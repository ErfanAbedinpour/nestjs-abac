import { Type } from '@nestjs/common';
import { ModuleRef } from '@nestjs/core';
import { IPolicyHandler } from '../interfaces/policy-handler.interface';
export type PolicyHandlerType = Type<IPolicyHandler>;
export declare class PolicyFactory {
    private readonly moduleRef;
    constructor(moduleRef: ModuleRef);
    resolveHandlers(handlers: PolicyHandlerType[]): IPolicyHandler[];
    userResource(): PolicyHandlerType[];
    listUsers(): PolicyHandlerType[];
    managePolicies(): PolicyHandlerType[];
}
