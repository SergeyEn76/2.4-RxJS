import { Test, TestingModule } from '@nestjs/testing';
import { RxjsService } from './rxjs.service';
import { beforeEach, describe, it } from 'node:test';

void describe('RxjsService', () => {
  let service: RxjsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [RxjsService],
    }).compile();

    service = module.get<RxjsService>(RxjsService);
  });

  void it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
