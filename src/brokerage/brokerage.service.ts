import { Injectable, NotFoundException } from '@nestjs/common';
import { Brokerage } from './brokerage.schema';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { CreateBrokerageDto } from './dto/create-brokerage.dto';
import { UpdateBrokerageDto } from './dto/update-brokerage.dto';

@Injectable()
export class BrokerService {
  constructor(
    @InjectModel(Brokerage.name) private brokerModel: Model<Brokerage>,
  ) {}

  async create(data: CreateBrokerageDto): Promise<Brokerage> {
    const newBroker = new this.brokerModel(data);
    return newBroker.save();
  }

  async findAll(): Promise<Brokerage[]> {
    return this.brokerModel.find().exec();
  }

  async findOne(id: string): Promise<Brokerage> {
    const broker = await this.brokerModel.findById(id).exec();
    if (!broker) throw new NotFoundException('Broker not found');
    return broker;
  }

  async update(id: string, data: UpdateBrokerageDto): Promise<Brokerage> {
    const updated = await this.brokerModel
      .findByIdAndUpdate(id, data, { new: true })
      .exec();
    if (!updated) throw new NotFoundException('Broker not found');
    return updated;
  }

  async remove(id: string): Promise<void> {
    const result = await this.brokerModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException('Broker not found');
  }
}
