import { IsIn, IsInt, IsString, Length, Max, Min } from 'class-validator';

export class CreateEquipmentDto {
  @IsString()
  @Length(1, 120)
  name: string;

  @IsIn(['camera', 'laptop', 'sensor', 'projector'])
  type: 'camera' | 'laptop' | 'sensor' | 'projector';

  @IsIn(['available', 'borrowed', 'repair'])
  status: 'available' | 'borrowed' | 'repair';

  @IsInt()
  @Min(0)
  @Max(5000)
  pricePerDay: number;

  @IsInt()
  @Min(2550)
  @Max(2569)
  year: number;
}