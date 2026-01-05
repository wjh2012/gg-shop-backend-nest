import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { User } from '../../users/user.entity';
import { Item } from '../../items/item.entity';
import { Order } from '../../orders/entities/order.entity';
import { OrderItem } from '../../orders/entities/order-item.entity';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbType = configService.get<string>('DB_TYPE', 'postgres');
        const isSqlite = dbType === 'sqlite';

        if (isSqlite) {
          return {
            type: 'sqlite',
            database: configService.get<string>('DB_DATABASE', 'ggshop.db'),
            entities: [User, Item, Order, OrderItem],
            synchronize: configService.get<boolean>('DB_SYNCHRONIZE', true),
          };
        }
        return {
          type: 'postgres',
          host: configService.get<string>('DB_HOST', 'localhost'),
          port: configService.get<number>('DB_PORT', 5432),
          username: configService.get<string>('DB_USERNAME', 'postgres'),
          password: configService.get<string>('DB_PASSWORD', 'postgres'),
          database: configService.get<string>('DB_DATABASE', 'ggshop'),
          entities: [User, Item, Order, OrderItem],
          synchronize: configService.get<boolean>('DB_SYNCHRONIZE', true),
        };
      },
    }),
  ],
})
export class DatabaseModule { }
