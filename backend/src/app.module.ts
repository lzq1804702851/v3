import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { getDatabaseConfig } from './config/database.config';
import { AuthModule } from './modules/auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { WebSocketModule } from './websocket/websocket.module';
import { SeedService } from './database/seeds/initial.seed';
import { UserEntity, RoleEntity, MenuEntity, LogEntity } from './database/entities';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: getDatabaseConfig,
    }),
    TypeOrmModule.forFeature([UserEntity, RoleEntity, MenuEntity, LogEntity]),
    AuthModule,
    UserModule,
    WebSocketModule,
  ],
  providers: [SeedService],
})
export class AppModule {}
