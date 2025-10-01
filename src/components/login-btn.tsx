import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from "next/router"

export default function Component() {
    const { data: session } = useSession()
    const router = useRouter();
    const error = router.query.error as string | undefined;

    return (
        <div className="flex items-center gap-4">
            {session ? (
                <>
                    <span className="text-white text-sm hidden sm:inline">
                        Signed in as <span className="font-semibold">{session.user?.email}</span>
                    </span>
                    <button
                        onClick={() => signOut()}
                        className="px-4 py-2 rounded-md bg-gray-800 text-white hover:bg-gray-700 transition-colors text-sm font-medium"
                    >
                        Sign out
                    </button>
                </>
            ) : (
                <button
                    onClick={() => signIn()}
                    className="px-4 py-2 rounded-md bg-white text-black hover:bg-gray-200 transition-colors text-sm font-medium"
                >
                    Sign in / Register
                </button>
            )}
            {error && (
                <span className="text-red-400 text-xs ml-2">
                    Auth error: {error}
                </span>
            )}
        </div>
    )
}