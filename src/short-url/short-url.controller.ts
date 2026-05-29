import { Controller, Post, Body, Get, Param, Res, UseGuards } from '@nestjs/common';
import { ShortUrlService } from './short-url.service';
import { CreateShortUrlDto } from './dto/create-short-url.dto';
import type { Response } from 'express';
import { AuthGuard } from 'src/auth/auth.guard';

@Controller()
export class ShortUrlController {
  constructor(private readonly shortUrlService: ShortUrlService) {}

  @Get("short-url")
  findAll() {
    return this.shortUrlService.findAll();
  }
  
  @UseGuards(AuthGuard)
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
