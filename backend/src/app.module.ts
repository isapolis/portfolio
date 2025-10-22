import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { Asistente } from './asistentes/asistentes.entity';
import { SubComision } from './subcomisiones/subcomisiones.entity';
import { AsistentesController } from './asistentes/asistentes.controller';
import { AsistentesService } from './asistentes/asistentes.service';
import { SubComisionesController } from './subcomisiones/subcomisiones.controller';
import { SubComisionesService } from './subcomisiones/subcomisiones.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get('DB_HOST'),
        port: config.get('DB_PORT'),
        username: config.get('DB_USER'),
        password: config.get('DB_PASS'),
        database: config.get('DB_NAME'),
        entities: [Asistente, SubComision],
        autoLoadEntities: true,
        synchronize: false,
        logging: true,
      }),
    }),
    TypeOrmModule.forFeature([Asistente, SubComision]),
  ],
  controllers: [AppController, AsistentesController, SubComisionesController],
  providers: [AppService, AsistentesService, SubComisionesService],
})
export class AppModule {}
