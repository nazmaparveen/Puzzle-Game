import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './modules/users/users.module';
// import { ScoresModule } from './modules/scores/dto/scores.module';
import { AuthModule } from './modules/auth/auth.module';
import { ScoresModule } from './modules/scores/scores.module';
// import { UsersModule } from './modules/users.module';
// import { UsersModule } from './users/users.module';

@Module({
  imports: [PrismaModule, UsersModule, ScoresModule ],
})
export class AppModule {}
