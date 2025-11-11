import { Controller, Post, Body, Get, Query } from '@nestjs/common';
import { ScoresService } from './scores.service';
import { CreateScoreDto } from './dto/create-score.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('scores')
@Controller('scores')
export class ScoresController {
  constructor(private service: ScoresService) {}

  @Post()
  @ApiOperation({ summary: 'Submit a new score' })
  async submit(@Body() dto: CreateScoreDto) {
    return this.service.create(dto.userId, dto.value, dto.mode);
  }

  @Get('top')
  @ApiOperation({ summary: 'Get top leaderboard scores' })
  async top(@Query('limit') limit = '10') {
    return this.service.top(parseInt(limit as string, 10) || 10);
  }

  @Get('user')
  @ApiOperation({ summary: 'Get scores for a user (query ?userId=)' })
  async forUser(@Query('userId') userId: string) {
    return this.service.forUser(parseInt(userId, 10));
  }
}
