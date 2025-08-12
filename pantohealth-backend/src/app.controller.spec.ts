import { Test, TestingModule } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

const mockAppService = {
  checkHealth: jest.fn(),
};

describe('AppController', () => {
  let appController: AppController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: mockAppService,
        },
      ],
    }).compile();

    appController = module.get<AppController>(AppController);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('health check', () => {
    it('should call the AppService checkHealth method', async () => {
      const expectedResult = { status: 'ok', info: {} };
      mockAppService.checkHealth.mockResolvedValue(expectedResult);

      const result = await appController.check();

      expect(result).toBe(expectedResult);
      expect(mockAppService.checkHealth).toHaveBeenCalledTimes(1);
    });
  });
});
