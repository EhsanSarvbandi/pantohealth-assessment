import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { SignalsService } from './signals.service';
import { Signal } from '../schemas/signal.schema';
import { CreateSignalDto } from '../dtos/create-signal.dto';
import { UpdateSignalDto } from '../dtos/update-signal.dto';

const mockSignal = (
  deviceId = 'test-device',
  id = '60c72b2f9b1d8e001f8e8b8b',
) => ({
  _id: new Types.ObjectId(id),
  deviceId,
  time: 123,
  dataLength: 1,
  dataVolume: 0,
  rawData: [],
});

const mockSignalModel = {
  create: jest.fn(),
  find: jest.fn(),
  findById: jest.fn(),
  findByIdAndUpdate: jest.fn(),
  findByIdAndDelete: jest.fn(),
};

describe('SignalsService', () => {
  let service: SignalsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SignalsService,
        {
          provide: getModelToken(Signal.name),
          useValue: mockSignalModel,
        },
      ],
    }).compile();

    service = module.get<SignalsService>(SignalsService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create and save a new signal', async () => {
      const createDto: CreateSignalDto = {
        deviceId: 'new-device',
        time: 123,
        rawData: [],
      };
      const expectedSignal = mockSignal('new-device');
      mockSignalModel.create.mockResolvedValue(expectedSignal);

      const result = await service.create(createDto);
      expect(result).toEqual(expectedSignal);
    });
  });

  describe('findAll', () => {
    it('should return an array of signals', async () => {
      const expectedSignals = [mockSignal()];
      mockSignalModel.find.mockReturnValue({
        exec: jest.fn().mockResolvedValue(expectedSignals),
      });

      const result = await service.findAll();
      expect(result).toEqual(expectedSignals);
    });
  });

  describe('findOne', () => {
    it('should find and return a signal by ID', async () => {
      const id = new Types.ObjectId().toHexString();
      const expectedSignal = mockSignal('test-device-1', id);
      mockSignalModel.findById.mockReturnValue({
        exec: jest.fn().mockResolvedValue(expectedSignal),
      });

      const result = await service.findOne(id);
      expect(result).toEqual(expectedSignal);
    });
  });

  describe('update', () => {
    it('should find by id, update, and return the updated signal', async () => {
      const id = new Types.ObjectId().toHexString();
      const updateDto: UpdateSignalDto = { deviceId: 'updated-device' };
      const expectedSignal = mockSignal('updated-device', id);
      mockSignalModel.findByIdAndUpdate.mockReturnValue({
        exec: jest.fn().mockResolvedValue(expectedSignal),
      });

      const result = await service.update(id, updateDto);
      expect(result).toEqual(expectedSignal);
      expect(mockSignalModel.findByIdAndUpdate).toHaveBeenCalledWith(
        id,
        updateDto,
        { new: true },
      );
    });
  });

  describe('remove', () => {
    it('should find by id and delete the signal', async () => {
      const id = new Types.ObjectId().toHexString();
      const expectedSignal = mockSignal('test-device-1', id);
      mockSignalModel.findByIdAndDelete.mockReturnValue({
        exec: jest.fn().mockResolvedValue(expectedSignal),
      });

      const result = await service.remove(id);
      expect(result).toEqual(expectedSignal);
      expect(mockSignalModel.findByIdAndDelete).toHaveBeenCalledWith(id);
    });
  });
});
