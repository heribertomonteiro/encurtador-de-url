import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import type { Response } from 'express';
import {nanoid} from 'nanoid';

@Injectable()
export class ShortUrlService {

  constructor(private prisma: PrismaService){}

  async findAll() {
    return this.prisma.shortUrl.findMany();
  }

  async create(createShortUrlDto: CreateShortUrlDto) {
    const shortCode = nanoid(6);

    const shortUrl = await this.prisma.shortUrl.create({
      data: {
        originalUrl: createShortUrlDto.originalUrl,
        shortCode,
      },
    });

    return {
      originalUrl: shortUrl.originalUrl,
      shortCode: shortUrl.shortCode,
      shortUrl: `${process.env.BASE_URL || 'http://localhost:3000'}/${shortUrl.shortCode}`,
    }
  }

  async redirect(code: string, res: Response) {
    const shortUrl = await this.prisma.shortUrl.findUnique({
      where: { shortCode: code },
    })

    if (!shortUrl) {
      throw new NotFoundException('URL not found');
    }

    await this.prisma.shortUrl.update({
      where: { id: shortUrl.id },
      data: {
        clicks: { increment: 1 }
      }
    })

    return res.redirect(shortUrl.originalUrl);
  }

  async stats(code: string) {
    const shortUrl = await this.prisma.shortUrl.findUnique({
      where: { shortCode: code },
    })

    if (!shortUrl) {
      throw new NotFoundException('URL not found');
    }

    return {
      originalUrl: shortUrl.originalUrl,
      shortCode: shortUrl.shortCode,
      clicks: shortUrl.clicks,
      createdAt: shortUrl.createdAt,
      shortUrl: `${process.env.BASE_URL || 'http://localhost:3000'}/${shortUrl.shortCode}`,
    }
  }
}
