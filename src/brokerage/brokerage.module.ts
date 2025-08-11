import { Module } from '@nestjs/common';
import { BrokerController } from './brokerage.controller';
import { BrokerService } from './brokerage.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Brokerage, BrokerageSchema } from './brokerage.schema';

@Module({
  imports: [MongooseModule.forFeature([
    {name: Brokerage.name, schema: BrokerageSchema},
  ])],
  controllers: [BrokerController],
  providers: [BrokerService]
})
export class BrokerModule {}
