import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type BrokerageDocument = Brokerage & Document;

@Schema()
export class Brokerage {
@Prop({ required: true })
  companyName: string;

  @Prop({ required: true })
  brokerName: string;

  @Prop({ required: true })
  brokerNumber: string;

  @Prop({ required: true })
  mc: string;

  @Prop({ required: true })
  pu: string;

  @Prop({ required: true })
  del: string;

  @Prop({ required: true, type: Date })
  avaDate: Date;
}

export const BrokerageSchema = SchemaFactory.createForClass(Brokerage);
