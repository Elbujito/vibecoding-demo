import Dexie, { Table } from 'dexie';

// User model
export interface User {
    uid: string;
    name: string;
    email: string;
    password?: string; // Optional for admin users
    type: 'individual' | 'business' | 'admin';
    isNewCustomer?: boolean;
    avatarUrl?: string;
    companyName?: string;
    createdAt?: Date;
    categoryId?: number; // Assigned category (e.g. for garage, car wash, etc.)
}

// Category model
export interface Category {
    id: number;
    name: string;
    icon: string;
    description?: string;
}

// Proposal model (generic, extensible)
export interface Proposal {
    id: number;
    title: string;
    categoryId: number;
    description: string;
    company: string;
    price: string;
    timeLeft: string;
    status: string;
    bids: number;
    userId?: number; // Link to User
    individualName?: string;
    isNewCustomer?: boolean;
    details?: Record<string, any>; // For car details, IT specs, etc.
    createdAt?: Date;
}

// Bid model
export interface Bid {
    id: number;
    proposalId: number;
    userId: number;
    amount: string;
    message?: string;
    createdAt?: Date;
}

// Message/Chat model (optional)
export interface Message {
    id: number;
    proposalId: number;
    senderId: number;
    content: string;
    sentAt: Date;
}

// Session model for login/logout support
export interface Session {
    id: number;
    userId: number;
    token: string;
    createdAt: Date;
    expiresAt?: Date;
}

export class AppDatabase extends Dexie {
    users!: Table<User, number>;
    categories!: Table<Category, number>;
    proposals!: Table<Proposal, number>;
    bids!: Table<Bid, number>;
    messages!: Table<Message, number>;
    sessions!: Table<Session, number>;

    constructor() {
        super('AppDatabase');
        this.version(1).stores({
            users: '++id,email,type,categoryId',
            categories: '++id,name',
            proposals: '++id,categoryId,company,status',
            bids: '++id,proposalId,userId',
            messages: '++id,proposalId,senderId',
            sessions: '++id,userId,token'
        });
    }
}

export const db = new AppDatabase();