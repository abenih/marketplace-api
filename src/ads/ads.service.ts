import { 
    Injectable, 
    NotFoundException, 
    ForbiddenException,
    BadRequestException
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateAdDto } from './dto/create-ad.dto';
import { UpdateAdDto } from './dto/update-ad.dto';
import { PaginationDto } from './dto/pagination.dto';
import { Ad, AdDocument, AdStatus } from './schemas/ad.schema';
import { Product, ProductDocument } from 'src/products/schemas/product.schema';

@Injectable()
export class AdsService {
    // CRUCIAL: Constructor must correctly inject both Ad and Product Models
    constructor(
        @InjectModel(Ad.name) private adModel: Model<AdDocument>,
        @InjectModel(Product.name) private productModel: Model<ProductDocument>,
    ) {}
    
    // The methods the controller is looking for:
    
    async createAd(
        createAdDto: CreateAdDto, 
        userId: string 
    ): Promise<AdDocument> {
        const productData = createAdDto.product; 
        const newProduct = new this.productModel(productData);
        const savedProduct = await newProduct.save();

        const newAd = new this.adModel({
            product: savedProduct._id, 
            owner: userId, 
        });

        const savedAd = await newAd.save();
        await savedAd.populate(['owner', 'product']);
        return savedAd;
    }
    
    async getAllAds(pagination: PaginationDto): Promise<AdDocument[]> {
        const { page, limit } = pagination;
        const skip = (page - 1) * limit;

        return this.adModel
            .find({ status: AdStatus.ACTIVE }) 
            .skip(skip)
            .limit(limit)
            .populate('product')
            .populate({
                path: 'owner',
                select: 'username -_id',
            })
            .exec();
    }

    async getAdById(id: string): Promise<AdDocument> {
        const ad = await this.adModel
            .findById(id)
            .populate('product')
            .populate({
                path: 'owner',
                select: 'username -_id',
            })
            .exec();
            
        if (!ad) {
            throw new NotFoundException(`Ad with ID "${id}" not found.`);
        }

        return ad;
    }

    async getMyAds(userId: string): Promise<AdDocument[]> {
        return this.adModel
            .find({ owner: userId })
            .populate('product')
            .populate({
                path: 'owner',
                select: 'username -_id',
            })
            .exec();
    }
    
    // PROTECTED: UPDATE
    async updateAd(
        adId: string, 
        userId: string, 
        updateAdDto: UpdateAdDto
    ): Promise<AdDocument> {
        
        const ad = await this.adModel.findById(adId).exec();

        if (!ad) {
            throw new NotFoundException(`Ad with ID "${adId}" not found.`);
        }
        
        if (ad.owner.toString() !== userId) {
            throw new ForbiddenException('You do not have permission to modify this ad.');
        }

        const updatedProduct = await this.productModel.findByIdAndUpdate(
            ad.product, 
            updateAdDto.product || {}, 
            { new: true, runValidators: true }
        ).exec();

        if (!updatedProduct) {
             throw new NotFoundException('Associated product not found.');
        }
        
        const updatedAd = await this.adModel.findByIdAndUpdate(
            adId,
            updateAdDto,
            { new: true, runValidators: true }
        ).exec();

        if (!updatedAd) {
             throw new NotFoundException(`Ad with ID "${adId}" not found for final update.`);
        }
        
        await updatedAd.populate(['owner', 'product']);
        return updatedAd;
    }

    // PROTECTED: DELETE
    async deleteAd(adId: string, userId: string): Promise<void> {
        
        const ad = await this.adModel.findById(adId).exec();

        if (!ad) {
            throw new NotFoundException(`Ad with ID "${adId}" not found.`);
        }

        if (ad.owner.toString() !== userId) {
            throw new ForbiddenException('You do not have permission to delete this ad.');
        }
        
        await this.productModel.deleteOne({ _id: ad.product }).exec();
        const adDeleteResult = await this.adModel.deleteOne({ _id: adId }).exec();

        if (adDeleteResult.deletedCount === 0) {
            throw new NotFoundException(`Ad with ID "${adId}" could not be deleted.`);
        }
    }
    
    // Obsolete methods (still need to exist for type safety from initial generator)
    update(id: string, updateAdDto: UpdateAdDto) {
      return `This action updates a #${id} ad (OBSOLETE)`;
    }

    remove(id: string) {
      return `This action removes a #${id} ad (OBSOLETE)`;
    }
}