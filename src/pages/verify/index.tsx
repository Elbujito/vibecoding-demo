import Head from 'next/head';
import Nav from '@ui/Nav';
import Header from '@ui/Header';
import Footer from '@ui/Footer';
import Search from '@ui/Search';
import PanelItem from '@ui/PanelItem';
import Panel from '@ui/Panel';
import PanelItemTrends from '@ui/PanelItemTrends';
import { useState, useRef } from 'react';
import { RiUpload2Line, RiFileLine, RiCheckLine, RiCloseLine, RiAlertLine, RiShieldCheckLine } from 'react-icons/ri';

interface VerificationResult {
    isScam: boolean;
    confidence: number;
    filename: string;
    fileType: string;
    warningFlags: {
        type: 'high' | 'medium' | 'low';
        description: string;
    }[];
    legitimateIndicators: string[];
    recommendations: string[];
}

export default function Verify() {
    const [file, setFile] = useState<File | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [result, setResult] = useState<VerificationResult | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (selectedFile: File) => {
        setFile(selectedFile);
        setResult(null);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    };

    const analyzeFile = () => {
        if (!file) return;

        setIsAnalyzing(true);

        // In a real app, this would be an API call to a backend service
        // For demo purposes, we'll simulate an analysis after a timeout
        setTimeout(() => {
            // Generate mock result based on filename
            const isScamResult = /invoice|statement|urgent|payment/i.test(file.name);
            const confidenceScore = isScamResult ? 85 + Math.floor(Math.random() * 10) : 20 + Math.floor(Math.random() * 20);

            const mockResult: VerificationResult = {
                isScam: isScamResult,
                confidence: confidenceScore,
                filename: file.name,
                fileType: file.type,
                warningFlags: isScamResult ? [
                    {
                        type: 'high',
                        description: 'Urgent payment request with pressure tactics'
                    },
                    {
                        type: 'high',
                        description: 'Suspicious contact information differs from official records'
                    },
                    {
                        type: 'medium',
                        description: 'Unusual payment method or destination requested'
                    },
                    {
                        type: 'low',
                        description: 'Document formatting inconsistencies detected'
                    }
                ] : [
                    {
                        type: 'low',
                        description: 'Minor formatting inconsistencies, but likely legitimate'
                    }
                ],
                legitimateIndicators: isScamResult ? [] : [
                    'Consistent branding with official company records',
                    'Valid business contact information verified',
                    'Standard payment methods requested',
                    'No urgent or threatening language detected'
                ],
                recommendations: isScamResult ? [
                    'Do not respond to this document or pay any requested amounts',
                    'Contact the purported company directly using their official contact information',
                    'Report this document to relevant authorities',
                    'Check your credit report for any suspicious activity'
                ] : [
                    'Document appears legitimate, but always verify by contacting the company directly',
                    'Keep this document for your records',
                    'Pay by the due date to avoid late fees'
                ]
            };

            setResult(mockResult);
            setIsAnalyzing(false);
        }, 2500);
    };

    const resetForm = () => {
        setFile(null);
        setResult(null);
    };

    return (
        <>
            <Head>
                <title>SES | Verification Checklist</title>
                <meta name="description" content="Verify procedures, payload commands, and telemetry against checklists" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <link rel="icon" href="/favicon.ico" />
            </Head>
            <div className="min-h-screen flex max-w-7xl mx-auto xl:grid xl:grid-cols-10 gap-5">
                <Nav />
                <main className="col-span-5 w-full border-x border-slate-200">
                    <Header title="Verification & Validation" />

                    <div className="p-4">
                        <h2 className="text-xl font-bold mb-2">Run Verification</h2>
                        <p className="text-slate-600 mb-6">
                            Upload procedures, command sets, or telemetry snapshots to validate against your mission checklist.
                        </p>

                        {!file && !result && (
                            <div
                                className={`border-2 border-dashed rounded-lg p-8 text-center mb-6 ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-slate-300'
                                    }`}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                onDrop={handleDrop}
                            >
                                <div className="mx-auto mb-4 w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center">
                                    <RiUpload2Line className="w-8 h-8 text-slate-500" />
                                </div>
                                <h3 className="text-lg font-medium mb-2">Drag & drop your document here</h3>
                                <p className="text-sm text-slate-500 mb-4">
                                    Supported formats: PDF, JPG, PNG (max 10MB)
                                </p>
                                <button
                                    onClick={triggerFileInput}
                                    className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                                >
                                    Browse Files
                                </button>
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileInputChange}
                                    className="hidden"
                                    accept=".pdf,.jpg,.jpeg,.png"
                                />
                            </div>
                        )}

                        {file && !isAnalyzing && !result && (
                            <div className="mb-6">
                                <div className="bg-white border border-slate-200 rounded-lg p-4">
                                    <div className="flex items-center gap-3 mb-4">
                                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                            <RiFileLine className="w-6 h-6 text-blue-600" />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium truncate">{file.name}</h3>
                                            <p className="text-sm text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                        </div>
                                        <button
                                            onClick={resetForm}
                                            className="text-slate-400 hover:text-slate-600 p-2"
                                        >
                                            <RiCloseLine className="w-5 h-5" />
                                        </button>
                                    </div>

                                    <button
                                        onClick={analyzeFile}
                                        className="w-full py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors"
                                    >
                                        Verify Checklist
                                    </button>
                                </div>

                                <div className="text-sm text-slate-500 mt-2 flex items-center gap-1">
                                    <RiShieldCheckLine className="w-4 h-4" />
                                    <span>Your document is analyzed securely and not stored on our servers.</span>
                                </div>
                            </div>
                        )}

                        {isAnalyzing && (
                            <div className="bg-white border border-slate-200 rounded-lg p-6 text-center mb-6">
                                <div className="flex justify-center mb-4">
                                    <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-blue-600"></div>
                                </div>
                                <h3 className="font-medium mb-2">Analyzing document...</h3>
                                <p className="text-sm text-slate-500">
                                    Our system is checking for common scam patterns and verifying authenticity.
                                </p>
                            </div>
                        )}

                        {result && (
                            <div className="mb-6">
                                <div className={`border rounded-lg overflow-hidden mb-4 ${result.isScam ? 'border-red-300' : 'border-green-300'
                                    }`}>
                                    {/* Header */}
                                    <div className={`p-4 flex items-center gap-3 ${result.isScam ? 'bg-red-50' : 'bg-green-50'
                                        }`}>
                                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${result.isScam ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'
                                            }`}>
                                            {result.isScam ? (
                                                <RiAlertLine className="w-7 h-7" />
                                            ) : (
                                                <RiCheckLine className="w-7 h-7" />
                                            )}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">
                                                {result.isScam ? 'Checklist Violations Detected' : 'Checks Passed'}
                                            </h3>
                                            <p className={`text-sm ${result.isScam ? 'text-red-700' : 'text-green-700'
                                                }`}>
                                                {result.isScam
                                                    ? `${result.confidence}% confidence policy violations present`
                                                    : `${result.confidence}% confidence checks passed`}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="p-4 bg-white">
                                        <div className="mb-4">
                                            <h4 className="font-medium mb-2">Document Details</h4>
                                            <div className="text-sm">
                                                <p>
                                                    <span className="text-slate-500">Filename:</span> {result.filename}
                                                </p>
                                                <p>
                                                    <span className="text-slate-500">File type:</span> {result.fileType}
                                                </p>
                                            </div>
                                        </div>

                                        {result.warningFlags.length > 0 && (
                                            <div className="mb-4">
                                                <h4 className="font-medium mb-2">Violations</h4>
                                                <div className="space-y-2">
                                                    {result.warningFlags.map((flag, index) => (
                                                        <div
                                                            key={index}
                                                            className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg ${flag.type === 'high' ? 'bg-red-50 text-red-700' :
                                                                flag.type === 'medium' ? 'bg-orange-50 text-orange-700' :
                                                                    'bg-yellow-50 text-yellow-700'
                                                                }`}
                                                        >
                                                            <div className={`w-1.5 h-1.5 rounded-full ${flag.type === 'high' ? 'bg-red-500' :
                                                                flag.type === 'medium' ? 'bg-orange-500' :
                                                                    'bg-yellow-500'
                                                                }`}></div>
                                                            <span>{flag.description}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {result.legitimateIndicators.length > 0 && (
                                            <div className="mb-4">
                                                <h4 className="font-medium mb-2">Pass Indicators</h4>
                                                <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                                                    {result.legitimateIndicators.map((indicator, index) => (
                                                        <li key={index}>{indicator}</li>
                                                    ))}
                                                </ul>
                                            </div>
                                        )}

                                        <div>
                                            <h4 className="font-medium mb-2">Recommendations</h4>
                                            <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                                                {result.recommendations.map((recommendation, index) => (
                                                    <li key={index}>{recommendation}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        onClick={resetForm}
                                        className="px-4 py-2 bg-white border border-slate-300 rounded-full hover:bg-slate-50 transition-colors text-sm"
                                    >
                                        Verify Another File
                                    </button>

                                    {result.isScam && (
                                        <button
                                            className="px-4 py-2 bg-red-100 text-red-700 border border-red-200 rounded-full hover:bg-red-200 transition-colors text-sm"
                                        >
                                            Open Incident
                                        </button>
                                    )}
                                </div>
                            </div>
                        )}

                        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4">
                            <h3 className="font-medium mb-2">Common Verification Checks</h3>
                            <ul className="list-disc pl-5 text-sm space-y-1 text-slate-700">
                                <li>Command limits and rate constraints</li>
                                <li>Time-in-view and contact window sufficiency</li>
                                <li>Station availability and conflicts</li>
                                <li>Telemetry schema and expected ranges</li>
                                <li>Operational policy acknowledgements</li>
                            </ul>
                        </div>
                    </div>
                </main>
                <aside className="col-span-3 hidden xl:flex flex-col w-[350px]">
                    <div className="sticky top-0">
                        <Search />
                        <Panel title="Recently Verified" href="/">
                            <div className="px-4 py-2 space-y-3">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                                            <RiAlertLine className="w-4 h-4 text-red-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">Electric Bill Alert</p>
                                            <p className="text-xs text-slate-500">35 reports of this scam</p>
                                        </div>
                                    </div>
                                    <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Scam</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                                            <RiCheckLine className="w-4 h-4 text-green-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">City Water Invoice</p>
                                            <p className="text-xs text-slate-500">Verified legitimate</p>
                                        </div>
                                    </div>
                                    <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Safe</span>
                                </div>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center">
                                            <RiAlertLine className="w-4 h-4 text-red-600" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-medium">IRS Tax Collection</p>
                                            <p className="text-xs text-slate-500">92 reports of this scam</p>
                                        </div>
                                    </div>
                                    <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full">Scam</span>
                                </div>
                            </div>
                        </Panel>
                        <Panel title="What's happening" href="/">
                            <PanelItemTrends
                                title="#AmazonEmailScam"
                                category="Scam Alert"
                                stat="32.8K"
                            />
                            <PanelItemTrends
                                title="Fake Parking Tickets"
                                category="Scam Alert"
                                stat="18.3K"
                            />
                            <PanelItemTrends
                                title="CityFitness Deal"
                                category="Hot Deal"
                                stat="24.2K"
                            />
                            <PanelItemTrends
                                title="EV Mechanics"
                                category="Service Search"
                                stat="15.9K"
                            />
                        </Panel>
                        <Footer />
                    </div>
                </aside>
            </div>
        </>
    );
}