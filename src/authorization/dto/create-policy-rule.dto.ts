import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsObject, IsOptional, IsString } from 'class-validator';
import { Action } from '../../common/enums/action.enum';
import { Subject } from '../../common/enums/subject.enum';

export class CreatePolicyRuleDto {
  @ApiProperty({ example: 'Admin read same department' })
  @IsString()
  name: string;

  @ApiProperty({ enum: Action, example: Action.Read })
  @IsEnum(Action)
  action: Action;

  @ApiProperty({ enum: Subject, example: Subject.User })
  @IsEnum(Subject)
  subject: Subject;

  @ApiProperty({
    example: { role: 'ADMIN', sameDepartment: true },
    description: 'ABAC attribute matchers (role, sameDepartment, isOwner, etc.)',
  })
  @IsObject()
  conditions: Record<string, unknown>;

  @ApiPropertyOptional({ example: true, default: true })
  @IsOptional()
  @IsBoolean()
  isActive?: boolean;
}
