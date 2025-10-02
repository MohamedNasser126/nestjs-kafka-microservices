import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { Partitioners } from 'kafkajs';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'Kafka_service',
        transport: Transport.KAFKA,
        options:{
          client:{
            brokers:['localhost:9092']
            
          },
          producer: {
            // 👇 Add the partitioner here
            createPartitioner: Partitioners.LegacyPartitioner,
          },
        }
      },
    ]),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
