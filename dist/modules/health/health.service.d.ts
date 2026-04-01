export declare class HealthService {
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
