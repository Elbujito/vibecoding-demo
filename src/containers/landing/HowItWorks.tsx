import { useTranslation } from "react-i18next";

export default function HowItWorks() {
    const { t } = useTranslation("common");

    return (
        <section className="w-full max-w-5xl mx-auto py-12 px-4">
            <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">{t("howitworks.title")}</h2>
            <div className="grid md:grid-cols-3 gap-8">
                <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-indigo-100 flex items-center justify-center mb-4">
                        <span className="text-indigo-600 text-2xl font-bold">1</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{t("howitworks.step1.title")}</h3>
                    <p className="text-gray-500">
                        {t("howitworks.step1.desc")}
                    </p>
                </div>
                <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                        <span className="text-blue-600 text-2xl font-bold">2</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{t("howitworks.step2.title")}</h3>
                    <p className="text-gray-500">
                        {t("howitworks.step2.desc")}
                    </p>
                </div>
                <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 rounded-full bg-orange-100 flex items-center justify-center mb-4">
                        <span className="text-orange-500 text-2xl font-bold">3</span>
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{t("howitworks.step3.title")}</h3>
                    <p className="text-gray-500">
                        {t("howitworks.step3.desc")}
                    </p>
                </div>
            </div>
        </section>
    );
}