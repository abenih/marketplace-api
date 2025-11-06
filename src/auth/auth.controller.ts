import { Controller, Post, Body, UsePipes, ValidationPipe } from '@nestjs/common';
import { AuthService } from './auth.service';
import { TelegramAuthDto } from './dto/telegram-auth.dto';

@Controller('auth') // Base route: /auth
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // Apply global validation pipe to this endpoint
  @UsePipes(new ValidationPipe({ transform: true }))
  @Post('telegram') // Full route: POST /auth/telegram
  async telegramAuth(@Body() telegramAuthDto: TelegramAuthDto) {
    // Service handles both registration and login
    return this.authService.authenticateTelegramUser(telegramAuthDto);
  }
}