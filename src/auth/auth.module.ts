import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';
import { UsersModule } from 'src/users/users.module'; // <-- Import UsersModule
import { JwtStrategy } from './strategy/jwt.strategy';

@Module({
  imports: [
    // 1. Import UsersModule to use the User Mongoose Model/Service
    UsersModule, 
    
    // 2. Configure Passport
    PassportModule.register({ defaultStrategy: 'jwt' }),

    // 3. Configure JWT asynchronously to read the secret from ConfigService
    JwtModule.registerAsync({
      imports: [ConfigModule], // Need ConfigModule to read .env
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        // Token expiry is a best practice for security
        signOptions: { expiresIn: '60m' }, 
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy,
],
  exports: [AuthService, JwtModule], // Export for use in other modules (e.g., Guards)
})
export class AuthModule {}