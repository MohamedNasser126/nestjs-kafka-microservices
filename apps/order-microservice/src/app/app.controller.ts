import { Controller, Get, Inject } from '@nestjs/common';
import { AppService } from './app.service';
import { ClientKafka, MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('Kafka_service') private readonly KafkaClient: ClientKafka
  ) {}
  async onModuleInit() {
    await this.KafkaClient.connect(); // 👈 ensures producer is ready
  }
  @Get()
  getData() {
    return this.appService.getData();
  }
  @MessagePattern('order-created')
  async handleOrderCreated(@Payload() order: any) {
    //Emit order processing
    await this.KafkaClient.emit('process', order);
    console.log('[order-created]:recived order ', order);
  }
}
