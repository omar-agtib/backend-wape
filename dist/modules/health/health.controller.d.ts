import { HealthService } from './health.service';
export declare class HealthController {
    private readonly healthService;
    constructor(healthService: HealthService);
    getHealth(): {
        status: string;
        timestamp: string;
        uptime: number;
    };
    getStatus(): {
        status: string;
        version: string;
        environment: string;
        timestamp: string;
    };
}
