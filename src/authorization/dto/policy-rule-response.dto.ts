import { ApiProperty } from '@nestjs/swagger';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';

export class PolicyRuleResponseDto {
  @ApiProperty({ example: 1 })
  id: number;

  @ApiProperty({ example: 'Admin read same department' })
  name: string;

  @ApiProperty({ enum: Action })
  action: Action;

  @ApiProperty({ enum: Subject })
  subject: Subject;

  @ApiProperty({ example: { role: 'ADMIN', sameDepartment: true } })
  conditions: Record<string, unknown>;

  @ApiProperty({ example: true })
  isActive: boolean;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
}
