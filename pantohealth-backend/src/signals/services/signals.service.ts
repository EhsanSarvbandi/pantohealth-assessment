import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { FilterQuery, Model } from 'mongoose';
import { RabbitSubscribe } from '@golevelup/nestjs-rabbitmq';
import { Signal } from '../schemas/signal.schema';
import type { SignalDocument } from '../schemas/signal.schema';
import type { XRayPayload } from '../dtos/xray-payload.dto';
import { CreateSignalDto } from '../dtos/create-signal.dto';
import { UpdateSignalDto } from '../dtos/update-signal.dto';
import { FilterSignalDto } from '../dtos/filter-signal.dto';

@Injectable()
export class SignalsService {
  private readonly logger = new Logger(SignalsService.name);
  constructor(
    @InjectModel(Signal.name) private signalModel: Model<SignalDocument>,
  ) {}

  @RabbitSubscribe({
    exchange: 'pantohealth-exchange',
    routingKey: 'x-ray.data',
    queue: 'x-ray-queue',
  })
  public async handleXRayData(msg: XRayPayload) {
    this.logger.debug(`Received raw message: ${JSON.stringify(msg)}`);
    try {
      const deviceId = Object.keys(msg)[0];
      if (!deviceId) {
        this.logger.error('Message is empty or invalid');
        return;
      }

      const signalData = msg[deviceId];
      const dataLength = signalData.data.length;

      const newSignal = new this.signalModel({
        deviceId: deviceId,
        time: signalData.time,
        dataLength: dataLength,
        dataVolume: 0,
        rawData: signalData.data,
      });

      const savedSignal = await newSignal.save();
      this.logger.log(`Signal saved to DB with id: ${savedSignal.id}`);
    } catch (error) {
      this.logger.error('Failed to process or save signal', error);
    }
  }

  async findAll(filterDto: FilterSignalDto): Promise<Signal[]> {
    const { deviceId, page = 1, limit = 10 } = filterDto;

    const filter: FilterQuery<Signal> = {};

    const skip = (page - 1) * limit;

    if (filterDto.deviceId) {
      filter.deviceId = { $regex: deviceId, $options: 'i' };
    }
    return await this.signalModel.find(filter).skip(skip).limit(limit).exec();
  }

  async findOne(id: string): Promise<Signal> {
    const signal = await this.signalModel.findById(id).exec();
    if (!signal) {
      throw new NotFoundException(`Signal with ID "${id}" not found`);
    }
    return signal;
  }

  async create(createSignalDto: CreateSignalDto): Promise<Signal> {
    const newSignalData = {
      ...createSignalDto,
      dataLength: createSignalDto.rawData.length,
      dataVolume: 0,
    };
    return this.signalModel.create(newSignalData);
  }

  async update(id: string, updateSignalDto: UpdateSignalDto): Promise<Signal> {
    const existingSignal = await this.signalModel
      .findByIdAndUpdate(id, updateSignalDto, { new: true })
      .exec();

    if (!existingSignal) {
      throw new NotFoundException(`Signal with ID "${id}" not found`);
    }
    return existingSignal;
  }

  async remove(id: string): Promise<Signal> {
    const deletedSignal = await this.signalModel.findByIdAndDelete(id).exec();
    if (!deletedSignal) {
      throw new NotFoundException(`Signal with ID "${id}" not found`);
    }
    return deletedSignal;
  }
}
