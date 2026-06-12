import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppModule } from './app.module';

async function bootstrap() {
  const grpcPort = process.env.GRPC_PORT ?? '50054';
  const rabbitUrl = process.env.RABBITMQ_URL ?? 'amqp://localhost:5672';
  const rabbitQueue = process.env.RABBITMQ_QUEUE ?? 'sales_queue';

  const app = await NestFactory.create(AppModule);

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.GRPC,
    options: {
      package: 'enrollment',
      protoPath: join(process.cwd(), '..', 'grpc-contracts', 'enrollment.proto'),
      url: `0.0.0.0:${grpcPort}`,
    },
  });

  app.connectMicroservice<MicroserviceOptions>({
    transport: Transport.RMQ,
    options: {
      urls: [rabbitUrl],
      queue: rabbitQueue,
      queueOptions: { durable: true },
    },
  });

  await app.startAllMicroservices();
  console.log(`Enrollment Service listening (gRPC ${grpcPort} & RMQ ${rabbitQueue})`);
}
bootstrap();
