import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// The AuthGuard will automatically execute the 'jwt' strategy we defined
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
    
    // Optional: Overwrite the handleRequest method to customize the error response
    handleRequest(err, user, info) {
        // If an error occurred (e.g., token expired, invalid signature) or user is null
        if (err || !user) {
            // Throw an UnauthorizedException if authentication fails
            throw err || new UnauthorizedException('Authentication failed. Please provide a valid token.');
        }
        return user;
    }
}