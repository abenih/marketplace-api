import { Injectable, NestMiddleware, Logger } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';

const MASKED_IP = '0.0.0.0';

@Injectable()
export class IpMaskingMiddleware implements NestMiddleware {
    private readonly logger = new Logger(IpMaskingMiddleware.name);

    use(req: Request, res: Response, next: NextFunction) {
        
        if (req.ip) {
            // FIX: Use type assertion (as any) to overwrite the read-only property 'ip'
            (req as any).originalIp = req.ip; 
            (req as any).ip = MASKED_IP; 
        }

        this.logger.debug(`IP Masked for request to ${req.url}. New IP: ${req.ip}`);

        next();
    }
}