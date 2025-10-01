import type { NextApiRequest, NextApiResponse } from 'next';
import { getFirestore } from 'firebase-admin/firestore';
import { getApps, initializeApp, cert } from 'firebase-admin/app';

// Initialize Firebase Admin SDK if not already initialized
if (!getApps().length) {
    initializeApp({
        credential: cert({
            projectId: process.env.FIREBASE_PROJECT_ID,
            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
        }),
    });
}

const db = getFirestore();

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse
) {
    try {
        // Fetch categories
        const categoriesSnap = await db.collection('categories').get();
        const categories = categoriesSnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));

        // Fetch proposals
        const proposalsSnap = await db.collection('proposals').get();
        const proposals = proposalsSnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));

        // Fetch users (optional, if needed for explore)
        const usersSnap = await db.collection('users').get();
        const users = usersSnap.docs.map(doc => ({
            id: doc.id,
            ...doc.data(),
        }));

        res.status(200).json({
            categories,
            proposals,
            users,
        });
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch feed data', details: (error as Error).message });
    }
}