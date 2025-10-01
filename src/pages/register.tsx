import Head from 'next/head';
import { useRouter } from 'next/router';
import { useState } from 'react';
import LandingHeader from '../components/LandingHeader';
import { getAuth, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { app } from '../lib/firebase';

export default function RegisterPage() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState(false);

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(false);

        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const password = (form.elements.namedItem('password') as HTMLInputElement).value;

        const auth = getAuth(app);

        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            if (name) {
                await updateProfile(userCredential.user, { displayName: name });
            }
            setSuccess(true);
            setLoading(false);
            setTimeout(() => {
                router.push('/login');
            }, 1200);
        } catch (err: any) {
            setError(err.message || "Registration failed. Please try again.");
            setLoading(false);
        }
    };

    return (
        <>
            <Head>
                <title>Register | Flare</title>
            </Head>
            <LandingHeader />
            <main className="flex flex-1 flex-col items-center justify-center min-h-[70vh] bg-gradient-to-br from-white via-indigo-50 to-orange-50 px-4">
                <div className="w-full max-w-md bg-white/90 rounded-2xl shadow-xl p-8 flex flex-col items-center">
                    <h1 className="text-3xl font-extrabold mb-2 text-center bg-gradient-to-r from-indigo-500 to-orange-400 bg-clip-text text-transparent">
                        Create your Flare account
                    </h1>
                    <p className="text-gray-600 mb-6 text-center">
                        Register to find and compare the best local services.
                    </p>
                    <form onSubmit={handleRegister} className="w-full flex flex-col gap-4">
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            className="px-4 py-3 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            required
                        />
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
                            {loading ? "Registering..." : "Register"}
                        </button>
                    </form>
                    {error && (
                        <div className="w-full mt-4 text-center text-red-600 font-semibold">
                            {error}
                        </div>
                    )}
                    {success && (
                        <div className="w-full mt-4 text-center text-green-600 font-semibold">
                            Registration successful! Redirecting to login...
                        </div>
                    )}
                    <div className="flex flex-col items-center mt-6 w-full">
                        <span className="text-gray-500 text-sm mb-2">Already have an account?</span>
                        <button
                            onClick={() => router.push('/login')}
                            className="px-4 py-2 rounded-md border border-indigo-400 text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors"
                        >
                            Login
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}