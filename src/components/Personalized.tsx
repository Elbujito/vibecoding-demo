import { useEffect, useState } from "react";
import { Category, User } from "src/database/database";
import { FaRegStar } from "react-icons/fa6";

export function DashboardPersonalizeButton({
    user,
    onCategoryChange,
    categories,
}: {
    user: User | null;
    onCategoryChange: (categoryId: number) => void;
    categories: Category[];
}) {
    const [open, setOpen] = useState(false);
    const [selectedCategory, setSelectedCategory] = useState<number | undefined>(user?.categoryId);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        setSelectedCategory(user?.categoryId);
    }, [user]);

    const handleSave = async () => {
        if (!user || !selectedCategory) return;
        setLoading(true);
        // Here you would call your backend (e.g. Firebase) to update the user's category
        // For demo, just update locally:
        setLoading(false);
        setSuccess(true);
        onCategoryChange(selectedCategory);
        setTimeout(() => setOpen(false), 1000);
    };

    return (
        <div className="mb-6 flex justify-end">
            <button
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow-lg hover:from-indigo-600 hover:to-orange-500 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-400"
                onClick={() => setOpen(true)}
            >
                <FaRegStar className="text-yellow-300 text-lg drop-shadow" />
                Personalize your dashboard
            </button>
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
                    <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md relative">
                        <button
                            className="absolute top-2 right-2 text-gray-400 hover:text-gray-700 text-2xl"
                            onClick={() => setOpen(false)}
                        >
                            &times;
                        </button>
                        <h2 className="text-xl font-bold mb-4 text-indigo-700">Configure your dashboard</h2>
                        <div className="mb-4">
                            <label className="block mb-2 font-medium">What type of business are you running?</label>
                            <input
                                type="text"
                                value={user?.companyName || ''}
                                disabled
                                className="w-full px-3 py-2 border rounded bg-gray-100"
                                placeholder="Your company name"
                            />
                        </div>
                        <div className="mb-4">
                            <label className="block mb-2 font-medium">Select your main category</label>
                            <select
                                className="w-full px-3 py-2 border rounded"
                                value={selectedCategory}
                                onChange={e => setSelectedCategory(Number(e.target.value))}
                            >
                                <option value="">Choose a category</option>
                                {categories.map(cat => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.icon} {cat.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <button
                            className="w-full px-4 py-2 rounded bg-gradient-to-r from-indigo-500 to-orange-400 text-white font-semibold shadow hover:from-indigo-600 hover:to-orange-500 transition"
                            onClick={handleSave}
                            disabled={loading || !selectedCategory}
                        >
                            {loading ? 'Saving...' : 'Save'}
                        </button>
                        {success && <div className="text-green-600 mt-3 text-center">Saved!</div>}
                    </div>
                </div>
            )}
        </div>
    );
}