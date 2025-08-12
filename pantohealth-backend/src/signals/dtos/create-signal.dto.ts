import { IsString, IsNotEmpty, IsNumber, IsArray } from 'class-validator';
export class CreateSignalDto {
  @IsString()
  @IsNotEmpty()
  deviceId: string;

  @IsNumber()
  @IsNotEmpty()
  time: number;

  @IsArray()
  @IsNotEmpty()
  rawData: any[];
}
