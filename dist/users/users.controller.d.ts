import { UsersService } from './users.service';
export declare class UsersController {
    private usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<{
        id: string;
        email: string;
        name: string;
        phone: string;
        avatar: string;
        role: string;
        class: string;
        section: string;
        rollNumber: string;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
}
