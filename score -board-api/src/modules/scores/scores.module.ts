import { Module } from '@nestjs/common';
// import { ScoresService } from './scores.service';
import { ScoresController } from './scores.controller';
import { PrismaService } from 'src/prisma/prisma.service';
import { ScoresService } from './scores.service';
// import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [ScoresController],
  providers: [ScoresService, PrismaService],
  exports: [ScoresService],
})
export class ScoresModule {}
