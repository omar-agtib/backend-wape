import { BaseEntity } from './base.entity';
export declare class Tool extends BaseEntity {
    name: string;
    description: string;
    category: string;
    url: string;
    icon: string;
    status: string;
    usageCount: number;
    cost: number;
    tags: string[];
}
