import { db } from './database';

// Sample categories
const categories = [
    { id: 1, name: 'Automotive', icon: 'https://cdn-icons-png.flaticon.com/512/743/743007.png', description: 'Garage and car services' },
    { id: 2, name: 'Car Wash', icon: 'https://cdn-icons-png.flaticon.com/512/809/809957.png', description: 'Car washing and cleaning' },
    { id: 3, name: 'Car Detailing', icon: 'https://cdn-icons-png.flaticon.com/512/854/854878.png', description: 'Detailing and polish' },
    { id: 4, name: 'Tires & Wheels', icon: 'https://cdn-icons-png.flaticon.com/512/1048/1048314.png', description: 'Tire and wheel services' },
    { id: 5, name: 'Diagnostics', icon: 'https://cdn-icons-png.flaticon.com/512/1048/1048313.png', description: 'Car diagnostics' },
];

// Sample users with categoryId assigned for business users
const users = [
    { uid: "1", name: 'Alice Dupont', email: 'alice@example.com', type: "individual" as const, isNewCustomer: true },
    { uid: "2", name: 'Jean Martin', email: 'jean@example.com', type: "individual" as const, isNewCustomer: false },
    { uid: "3", name: 'Emma Leroy', email: 'emma@example.com', type: "individual" as const, isNewCustomer: true },
    { uid: "4", name: 'Paul Girard', email: 'paul@example.com', type: "individual" as const, isNewCustomer: false },
    { uid: "5", name: 'Lucas Petit', email: 'lucas@example.com', type: "individual" as const, isNewCustomer: false },
    { uid: "6", name: 'AutoCare Mechanics', email: 'contact@autocare.com', type: "business" as const, companyName: 'AutoCare Mechanics', categoryId: 1 },
    { uid: "7", name: 'Garage Express', email: 'express@garage.com', type: "business" as const, companyName: 'Garage Express', categoryId: 1 },
    { uid: "8", name: 'Sophie Bernard', email: 'sophie@example.com', type: "individual" as const, isNewCustomer: true },
];

// Sample proposals
const proposals = [
    {
        id: 1,
        title: 'Fleet Vehicle Maintenance',
        categoryId: 1,
        description: 'Comprehensive maintenance for 10 fleet vehicles.',
        company: 'AutoCare Mechanics',
        price: '$1,200',
        timeLeft: '2 days',
        status: 'Open',
        bids: 5,
        userId: 6,
        createdAt: new Date(),
    },
    {
        id: 2,
        title: 'Car Maintenance Request',
        categoryId: 1,
        description: 'Oil change and tire rotation for a personal vehicle.',
        company: 'Individual',
        price: '$150',
        timeLeft: '3 days',
        status: 'Open',
        bids: 2,
        userId: 1,
        individualName: 'Alice Dupont',
        isNewCustomer: true,
        details: {
            brand: 'Toyota',
            model: 'Corolla',
            year: 2018,
            mileage: '45,000 km',
            fuel: 'Petrol',
        },
        createdAt: new Date(),
    },
    {
        id: 3,
        title: 'Brake Pad Replacement',
        categoryId: 1,
        description: 'Replace brake pads for a family SUV.',
        company: 'Individual',
        price: '$200',
        timeLeft: '1 day',
        status: 'Open',
        bids: 3,
        userId: 2,
        individualName: 'Jean Martin',
        isNewCustomer: false,
        details: {
            brand: 'Honda',
            model: 'CR-V',
            year: 2020,
            mileage: '22,000 km',
            fuel: 'Diesel',
        },
        createdAt: new Date(),
    },
    {
        id: 4,
        title: 'Full Car Detailing',
        categoryId: 3,
        description: 'Interior and exterior detailing for sedan.',
        company: 'Individual',
        price: '$180',
        timeLeft: '4 days',
        status: 'Open',
        bids: 2,
        userId: 3,
        individualName: 'Emma Leroy',
        isNewCustomer: true,
        details: {
            brand: 'Peugeot',
            model: '508',
            year: 2019,
            mileage: '35,000 km',
            fuel: 'Diesel',
        },
        createdAt: new Date(),
    },
    {
        id: 5,
        title: 'Car Wash',
        categoryId: 2,
        description: 'Premium car wash for SUV.',
        company: 'Individual',
        price: '$40',
        timeLeft: '1 day',
        status: 'Open',
        bids: 1,
        userId: 4,
        individualName: 'Paul Girard',
        isNewCustomer: false,
        details: {
            brand: 'Volkswagen',
            model: 'Tiguan',
            year: 2021,
            mileage: '15,000 km',
            fuel: 'Hybrid',
        },
        createdAt: new Date(),
    },
    {
        id: 6,
        title: 'Tire Change',
        categoryId: 4,
        description: 'Change all four tires for winter season.',
        company: 'Individual',
        price: '$350',
        timeLeft: '2 days',
        status: 'Open',
        bids: 4,
        userId: 5,
        individualName: 'Lucas Petit',
        isNewCustomer: false,
        details: {
            brand: 'Renault',
            model: 'Clio',
            year: 2017,
            mileage: '60,000 km',
            fuel: 'Petrol',
        },
        createdAt: new Date(),
    },
    {
        id: 7,
        title: 'Engine Diagnostics',
        categoryId: 5,
        description: 'Diagnose engine issues for a compact car.',
        company: 'Individual',
        price: '$100',
        timeLeft: '5 days',
        status: 'Open',
        bids: 1,
        userId: 8,
        individualName: 'Sophie Bernard',
        isNewCustomer: true,
        details: {
            brand: 'Ford',
            model: 'Focus',
            year: 2015,
            mileage: '90,000 km',
            fuel: 'Petrol',
        },
        createdAt: new Date(),
    },
    {
        id: 8,
        title: 'Express Oil Change',
        categoryId: 1,
        description: 'Quick oil change for busy professionals.',
        company: 'Garage Express',
        price: '$60',
        timeLeft: '1 day',
        status: 'Open',
        bids: 2,
        userId: 7,
        createdAt: new Date(),
    },
];

// Sample bids
const bids = [
    { id: 1, proposalId: 2, userId: 6, amount: '$140', message: 'We can do it tomorrow.', createdAt: new Date() },
    { id: 2, proposalId: 3, userId: 6, amount: '$190', message: 'Available this week.', createdAt: new Date() },
    { id: 3, proposalId: 4, userId: 6, amount: '$170', message: 'Includes interior shampoo.', createdAt: new Date() },
    { id: 4, proposalId: 7, userId: 7, amount: '$95', message: 'Diagnostics with report.', createdAt: new Date() },
    { id: 5, proposalId: 8, userId: 1, amount: '$55', message: 'Can you do it after 5pm?', createdAt: new Date() },
];

// Sample messages
const messages = [
    { id: 1, proposalId: 2, senderId: 1, content: 'Can you do it on Saturday?', sentAt: new Date() },
    { id: 2, proposalId: 2, senderId: 6, content: 'Yes, Saturday is available.', sentAt: new Date() },
    { id: 3, proposalId: 7, senderId: 8, content: 'Is the check engine light on?', sentAt: new Date() },
    { id: 4, proposalId: 8, senderId: 7, content: 'We offer express service every morning.', sentAt: new Date() },
];

// Initialize the database with random data
export async function initDatabase() {
    await db.transaction(
        'rw',
        [db.users, db.categories, db.proposals, db.bids, db.messages],
        async () => {
            await db.users.clear();
            await db.categories.clear();
            await db.proposals.clear();
            await db.bids.clear();
            await db.messages.clear();

            await db.users.bulkAdd(users);
            await db.categories.bulkAdd(categories);
            await db.proposals.bulkAdd(proposals);
            await db.bids.bulkAdd(bids);
            await db.messages.bulkAdd(messages);
        }
    );
}