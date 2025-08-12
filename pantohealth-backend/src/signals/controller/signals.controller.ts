import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { SignalsService } from '../services/signals.service';
import { ParseMongoIdPipe } from 'src/common/pipes/parse-mongo-id/parse-mongo-id.pipe';
import { CreateSignalDto } from '../dtos/create-signal.dto';
import { UpdateSignalDto } from '../dtos/update-signal.dto';
import { FilterSignalDto } from '../dtos/filter-signal.dto';

@Controller('signals')
export class SignalsController {
  constructor(private readonly signalsService: SignalsService) {}

  @Get()
  async findAll(@Query() filterDto: FilterSignalDto) {
    return await this.signalsService.findAll(filterDto);
  }

  @Get(':id')
  async findOne(@Param('id', ParseMongoIdPipe) id: string) {
    return await this.signalsService.findOne(id);
  }

  @Post()
  async create(@Body() createSignalDto: CreateSignalDto) {
    return await this.signalsService.create(createSignalDto);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseMongoIdPipe) id: string,
    @Body() updateSignalDto: UpdateSignalDto,
  ) {
    return await this.signalsService.update(id, updateSignalDto);
  }

  @Delete(':id')
  async remove(@Param('id', ParseMongoIdPipe) id: string) {
    return await this.signalsService.remove(id);
  }
}
