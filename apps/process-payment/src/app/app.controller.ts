import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import {
  ClientKafka,
  EventPattern,
  MessagePattern,
  Payload,
} from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    @Inject('Kafka_service') private readonly KafkaClient: ClientKafka,
    private readonly appService: AppService
  ) {}
  async onModuleInit() {
    await this.KafkaClient.connect(); // 👈 ensures producer is ready
  }
  @Get()
  getData() {
    return this.appService.getData();
  }
  @EventPattern('process')
  async messageRecieved(@Payload() data: any) {
    console.log('payment recieved now ', data);
    await this.KafkaClient.emit('payment-is-here-topic2', data);
  }
}
