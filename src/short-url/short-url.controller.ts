import { Controller, Post, Body, Get, Param, Res } from '@nestjs/common';
import { ShortUrlService } from './short-url.service';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import type { Response } from 'express';

@Controller()
export class ShortUrlController {
  constructor(private readonly shortUrlService: ShortUrlService) {}

  @Post('short-url')
  create(@Body() createShortUrlDto: CreateShortUrlDto) {
    return this.shortUrlService.create(createShortUrlDto);
  }

  @Get(':code')
  async redirect(@Param('code') code: string, @Res() res: Response) {
    return this.shortUrlService.redirect(code, res);
  }

  @Get('short-url/:code/stats')
  async stats(@Param('code') code: string) {
    return this.shortUrlService.stats(code);
  }
}
