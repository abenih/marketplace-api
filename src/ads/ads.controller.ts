import { 
    Controller, 
    Get, 
    Post, 
    Body, 
    Patch, 
    Param, 
    Delete, 
    UseGuards, 
    Request, 
    HttpStatus, 
    HttpCode, 
    UsePipes, 
    ValidationPipe, 
    Query,
    Put 
} from '@nestjs/common';
import { AdsService } from './ads.service';
import { CreateAdDto } from './dto/create-ad.dto';
import { UpdateAdDto } from './dto/update-ad.dto';
import { PaginationDto } from './dto/pagination.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@Controller('ads')
export class AdsController {
  constructor(private readonly adsService: AdsService) {}

  // ----------------------------------------------------------------------
  // PROTECTED: CREATE AD (POST /ads)
  // ----------------------------------------------------------------------
  @UseGuards(JwtAuthGuard)
  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UsePipes(new ValidationPipe({ transform: true }))
  async createAd(
    @Body() createAdDto: CreateAdDto,
    @Request() req
  ) {
    const userId = req.user.userId;
    return this.adsService.createAd(createAdDto, userId);
  }

  // ----------------------------------------------------------------------
  // PUBLIC: GET ALL ADS (GET /ads)
  // ----------------------------------------------------------------------
  @Get()
  @UsePipes(new ValidationPipe({ transform: true }))
  getAllAds(@Query() paginationDto: PaginationDto) {
    return this.adsService.getAllAds(paginationDto);
  }

  // ----------------------------------------------------------------------
  // PUBLIC: GET AD BY ID (GET /ads/:id) - KEEP THIS ONE
  // ----------------------------------------------------------------------
  @Get(':id')
  getAdById(@Param('id') id: string) {
    return this.adsService.getAdById(id);
  }
  
  // ----------------------------------------------------------------------
  // NEW PROTECTED: GET MY ADS (GET /ads/my-ads)
  // ----------------------------------------------------------------------
  @UseGuards(JwtAuthGuard)
  @Get('my-ads') // Full Route: GET /ads/my-ads
  getMyAds(@Request() req) {
    const userId = req.user.userId;
    return this.adsService.getMyAds(userId);
  }

  // ----------------------------------------------------------------------
  // NEW PROTECTED: UPDATE AD (PUT /ads/:id) - Replaces @Patch(':id')
  // ----------------------------------------------------------------------
  @UseGuards(JwtAuthGuard)
  @Put(':id') 
  @UsePipes(new ValidationPipe({ transform: true }))
  updateAd(
    @Param('id') adId: string, 
    @Body() updateAdDto: UpdateAdDto,
    @Request() req
  ) {
    const userId = req.user.userId;
    return this.adsService.updateAd(adId, userId, updateAdDto); 
  }

  // ----------------------------------------------------------------------
  // NEW PROTECTED: DELETE AD (DELETE /ads/:id) - Replaces old @Delete(':id')
  // ----------------------------------------------------------------------
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async deleteAd(
    @Param('id') adId: string,
    @Request() req
  ) {
    const userId = req.user.userId;
    await this.adsService.deleteAd(adId, userId);
  }
}