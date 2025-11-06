import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ConfigService } from '@nestjs/config';
import { ExtractJwt, Strategy } from 'passport-jwt';

// Define the expected payload from the token (must match what we signed in auth.service.ts)
interface JwtPayload {
    sub: string; // User ID
    username: string;
}

@Injectable()
// PassportStrategy takes two arguments: the strategy (Strategy) and an optional name ('jwt' by default)
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(private configService: ConfigService) {
    
	const secret = configService.get<string>('JWT_SECRET');

    if (!secret) {
        throw new Error('JWT_SECRET environment variable is not set. Please check your .env file.');
    }
	
	
	super({
      // 1. How to extract the JWT from the request (Bearer Token in the header)
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      
      // 2. Secret used to sign the token (must match the one in AuthModule/JwtModule)
      secretOrKey: secret,
      // 3. Ignore expiration check (false means honor the 'exp' field)
      ignoreExpiration: false,
    });
  }

  /**
   * Validation Method: This runs after the token is successfully verified.
   * The returned value is attached to the Request object as req.user
   */
  async validate(payload: JwtPayload) {
    // Basic validation: ensure the user ID is present
    if (!payload.sub) {
        throw new UnauthorizedException();
    }
    
    // NOTE: In a real app, you would fetch the user from the DB here
    // to ensure they are still active/exist before returning their data.
    // For this boilerplate, we just return the payload data.
    return { userId: payload.sub, username: payload.username };
  }
}