import { IsNotEmpty, IsNumber, IsString, IsPhoneNumber, MinLength } from 'class-validator';

export class TelegramAuthDto {

    @IsNumber()
    @IsNotEmpty()
    telegramId: number;

    // Use IsPhoneNumber to ensure valid E.164 format (e.g., +1234567890)
    @IsString()
    @IsNotEmpty()
    @IsPhoneNumber()
    phoneNumber: string;

    @IsString()
    @IsNotEmpty()
    username: string;

    // Basic security check: minimum password length
    @IsString()
    @IsNotEmpty()
    @MinLength(8, { message: 'Password must be at least 8 characters' })
    password: string;
}