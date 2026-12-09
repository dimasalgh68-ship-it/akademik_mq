import { Module } from '@nestjs/common';
import { FinalGradesController } from './final-grades.controller';
import { FinalGradesService } from './final-grades.service';

@Module({
  controllers: [FinalGradesController],
  providers: [FinalGradesService],
})
export class FinalGradesModule {}
