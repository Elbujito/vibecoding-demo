import { useTranslation } from "react-i18next";

export default function Features() {
    const { t } = useTranslation("common");

    return (
        <section className="w-full max-w-6xl mx-auto py-16 px-4">
            <div className="grid md:grid-cols-3 gap-10">
                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                        <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
                            <rect x="6" y="10" width="20" height="12" rx="3" fill="#6366f1" />
                            <rect x="10" y="14" width="12" height="4" rx="2" fill="#fff" />
                        </svg>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{t("features.digitization.title")}</h3>
                    <p className="text-gray-500">
                        {t("features.digitization.desc")}
                    </p>
                </div>
                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                        <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
                            <circle cx="16" cy="16" r="12" fill="#f59e42" />
                            <path d="M10 18l4-4 4 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{t("features.validation.title")}</h3>
                    <p className="text-gray-500">
                        {t("features.validation.desc")}
                    </p>
                </div>
                <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                        <svg width="32" height="32" fill="none" viewBox="0 0 32 32">
                            <rect x="8" y="8" width="16" height="16" rx="8" fill="#818cf8" />
                            <path d="M16 12v4l2 2" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{t("features.ai.title")}</h3>
                    <p className="text-gray-500">
                        {t("features.ai.desc")}
                    </p>
                </div>
            </div>
        </section>
    );
}