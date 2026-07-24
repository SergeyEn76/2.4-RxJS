import { Controller, Get, Query } from '@nestjs/common';
import { RxjsService } from './rxjs.service';
import type { IParamText } from './interfaces/text-param';

@Controller('rxjs')
export class RxjsController {
  constructor(private rxjsService: RxjsService) {}

  @Get('repositories/')
  async repositories(@Query() { text, hub }: IParamText) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-return
    return await this.rxjsService.searchRepositories(text, hub);
  }
}
