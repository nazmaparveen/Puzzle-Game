import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
// import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ScoresService {
  constructor(private prisma: PrismaService) {}

  // Create a new score
  async create(userId: number, value: number, mode: string) {
    return this.prisma.score.create({
      data: { userId, value, mode },
    });
  }

  // Get top N scores (default: 10)
  async top(limit = 10) {
    return this.prisma.score.findMany({
      orderBy: { value: 'desc' },
      take: limit,
      include: { user: { select: { id: true, username: true, email: true } } },
    });
  }

  // Get all scores for a specific user
  async forUser(userId: number) {
    return this.prisma.score.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
