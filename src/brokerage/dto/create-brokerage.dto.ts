// src/brokerage/dto/create-brokerage.dto.ts
import { IsString, IsNotEmpty, IsDateString, IsDate } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateBrokerageDto {
    @IsNotEmpty()
  @IsString()
  companyName: string;

  @IsNotEmpty()
  @IsString()
  brokerName: string;

  @IsNotEmpty()
  @IsString()
  brokerNumber: string;

  @IsNotEmpty()
  @IsString()
  mc: string;

  @IsNotEmpty()
  @IsString()
  pu: string;

  @IsNotEmpty()
  @IsString()
  del: string;

  @IsNotEmpty()
  @Type(() => Date)
  @IsDate()
  avaDate: Date;
}
