import type { NextApiRequest, NextApiResponse } from 'next';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY as string, {
    apiVersion: '2025-05-28.basil',
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        // Create checkout session
        const { priceId, successUrl, cancelUrl, customerEmail } = req.body;

        if (!priceId || !successUrl || !cancelUrl) {
            return res.status(400).json({ error: 'Missing required parameters' });
        }

        try {
            const session = await stripe.checkout.sessions.create({
                mode: 'subscription',
                payment_method_types: ['card'],
                line_items: [
                    {
                        price: priceId,
                        quantity: 1,
                    },
                ],
                success_url: successUrl,
                cancel_url: cancelUrl,
                customer_email: customerEmail,
            });

            return res.status(200).json({ sessionId: session.id, url: session.url });
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    } else if (req.method === 'GET') {
        // Fetch all active products with their prices
        try {
            const products = await stripe.products.list({ active: true, limit: 20 });
            const prices = await stripe.prices.list({ active: true, limit: 50 });

            // Map prices to products
            const productsWithPrices = products.data.map(product => {
                const productPrices = prices.data.filter(price => price.product === product.id);
                return {
                    ...product,
                    prices: productPrices,
                };
            });

            return res.status(200).json({ products: productsWithPrices });
        } catch (error: any) {
            return res.status(500).json({ error: error.message });
        }
    } else {
        return res.status(405).json({ error: 'Method not allowed' });
    }
}