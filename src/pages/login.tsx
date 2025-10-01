import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import LandingHeader from '../components/LandingHeader';

export default function LoginPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleSignIn = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        router.push('/explore');
        setLoading(false);
    };

    return (
        <>
            <Head>
                <title>Login | Flare</title>
            </Head>
            <LandingHeader />
            <main className="flex flex-1 flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-white via-indigo-50 to-orange-50 px-4">
                <div className="w-full max-w-md bg-white/90 rounded-2xl shadow-xl p-8 flex flex-col items-center">
                    <h1 className="text-3xl font-extrabold mb-2 text-center bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                        Welcome to Flare
                    </h1>
                    <p className="text-gray-600 mb-6 text-center">
                        Sign in to your account or create a new one to get started.
                    </p>
                    <form onSubmit={handleSignIn} className="w-full flex flex-col gap-4">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            required
                        />
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            required
                        />
                        <button
                            type="submit"
                            className="w-full px-4 py-3 rounded-md bg-gradient-to-r from-orange-400 to-indigo-600 text-white font-semibold shadow hover:from-orange-500 hover:to-indigo-700 transition-colors"
                            disabled={loading}
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>
                    {error && (
                        <div className="w-full mt-4 text-center text-red-600 font-semibold">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="w-full mt-4 text-center text-green-600 font-semibold">
                            Login successful! Redirecting...
                        </div>
                    )}
                    <div className="flex flex-col items-center mt-6 w-full">
                        <span className="text-gray-500 text-sm mb-2">Don&apos;t have an account?</span>
                        <button
                            onClick={() => router.push('/register')}
                            className="px-4 py-2 rounded-md border border-indigo-400 text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors"
                        >
                            Register
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}