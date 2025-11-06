import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { TelegramAuthDto } from './dto/telegram-auth.dto';
import { User, UserDocument } from 'src/users/schemas/user.schema';

// Define the payload structure for the JWT
interface JwtPayload {
    sub: string; // Convention: 'sub' for subject (user ID)
    username: string;
}

@Injectable()
export class AuthService {
    // Inject the User Model and the JwtService
    constructor(
        @InjectModel(User.name) private userModel: Model<UserDocument>,
        private jwtService: JwtService,
    ) {}

    async authenticateTelegramUser(dto: TelegramAuthDto): Promise<{ accessToken: string }> {
        const { telegramId, username, password, phoneNumber } = dto;
        
        // 1. Find user by telegramId (Login Check)
        const user = await this.userModel.findOne({ telegramId }).exec();

        // -------------------------------------------------------------
        // A) LOGIN PATH: User Exists
        // -------------------------------------------------------------
        if (user) {
            // Compare the provided password with the stored hash
            const isMatch = await bcrypt.compare(password, user.password);

            if (!isMatch) {
                // Password mismatch
                throw new UnauthorizedException('Invalid credentials');
            }

            // Password matches: generate token
            return this.signToken(user);
        }

        // -------------------------------------------------------------
        // B) REGISTRATION PATH: User Does Not Exist
        // -------------------------------------------------------------

        // 2. Check if username is already taken (Conflict Check)
        const existingUsername = await this.userModel.findOne({ username }).exec();
        if (existingUsername) {
            throw new ConflictException('Username already taken');
        }

        // 3. Hash the password (cost factor of 10)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // 4. Create and save the new user document
        const newUser = new this.userModel({
            telegramId,
            phoneNumber,
            username,
            password: hashedPassword, // Store the HASHED password
        });

        const savedUser = await newUser.save();

        // 5. Generate and return the JWT for the new user
        return this.signToken(savedUser);
    }
    
    // Private helper function to generate the JWT
    private signToken(user: UserDocument): { accessToken: string } {
        // FIX: Use user.id which is the Mongoose virtual getter for _id.toString(), resolving the TS error.
        const payload: JwtPayload = { sub: user.id.toString(), username: user.username };
        const accessToken = this.jwtService.sign(payload);
        return { accessToken };
    }
}