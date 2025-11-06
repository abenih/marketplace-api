import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { AdsService } from './ads.service'; // <-- Correct local import
import { AdsController } from './ads.controller'; // <-- Correct local import
import { Ad, AdSchema } from './schemas/ad.schema'; // <-- Correct local import
import { ProductsModule } from 'src/products/products.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Ad.name, schema: AdSchema },
    ]),
    ProductsModule,
  ],
  controllers: [AdsController],
  providers: [AdsService],
})
export class AdsModule {}