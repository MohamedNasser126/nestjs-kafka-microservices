import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientKafka, MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('Kafka_service') private readonly KafkaClient: ClientKafka
  ) {}

  @Get()
  getData() {
    return this.appService.getData();
  }
  @MessagePattern('process')
  processPayment(@Payload() data: any) {
    this.KafkaClient.emit('process-recieved', data);
    console.log('[Payment service] payment in process', data);
  }
}
