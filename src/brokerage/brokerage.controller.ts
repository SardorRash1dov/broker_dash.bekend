import { Body, Controller,  Delete, Get, Param, Post, Put } from '@nestjs/common';
import { BrokerService } from './brokerage.service';
import { Brokerage } from './brokerage.schema';
import { CreateBrokerageDto } from './dto/create-brokerage.dto';
import { UpdateBrokerageDto } from './dto/update-brokerage.dto';

@Controller('brokerage')
export class BrokerController {
  constructor(private readonly brokerService: BrokerService) {}

    @Post()
  create(@Body() data: CreateBrokerageDto) {
    return this.brokerService.create(data);
  }

  @Get()
  findAll() {
    return this.brokerService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.brokerService.findOne(id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() data: UpdateBrokerageDto) {
    return this.brokerService.update(id, data);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.brokerService.remove(id);
  }
}
