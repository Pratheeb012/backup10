import React, { useState, useEffect } from 'react';

// --- ICONS (No changes) ---
const TextIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-rose-800 dark:text-rose-300"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
);
const AudioIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600 dark:text-slate-300"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/></svg>
);
const VideoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600 dark:text-slate-300"><path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/></svg>
);
const DocumentIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-600 dark:text-slate-300"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/></svg>
);
const UploadIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-slate-400 dark:text-slate-500 mb-2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
);
const LoadingSpinner = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);
const SunIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>;
const MoonIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;


// --- REUSABLE CARD COMPONENT ---
const InputCard = ({ icon, iconBgColor, title, description, children }) => (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-md dark:shadow-black/20 transition-all duration-300 flex flex-col hover:shadow-2xl hover:shadow-rose-800/40 dark:hover:shadow-rose-300/20">
        <div className="flex items-center mb-4">
            <div className={`flex-shrink-0 p-3 rounded-full ${iconBgColor}`}>
                {icon}
            </div>
            <h2 className="text-2xl font-semibold ml-4 text-slate-800 dark:text-slate-100 font-poppins">{title}</h2>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-xl mb-4 flex-grow">{description}</p>
        <div className="mt-auto">
            {children}
        </div>
    </div>
);

// --- TEXT INPUT AREA ---
const TextInputArea = () => {
    const [inputText, setInputText] = useState('');
    const [outputText, setOutputText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleTextAnalysis = async () => {
        if (!inputText.trim()) {
            setError("Please enter some text to analyze.");
            return;
        }
        setIsLoading(true);
        setError('');
        setOutputText('');

        try {
            const prompt = `Please provide a concise summary of the following text:\n\n"${inputText}"`;
            const chatHistory = [{ role: "user", parts: [{ text: prompt }] }];
            const payload = { contents: chatHistory };
            const apiKey = "";
            const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

            const response = await fetch(apiUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.statusText}`);
            }

            const result = await response.json();
            
            if (result.candidates && result.candidates.length > 0 && result.candidates[0].content.parts.length > 0) {
                const analysisResult = result.candidates[0].content.parts[0].text;
                setOutputText(analysisResult);
            } else {
                throw new Error("Invalid response structure from the API.");
            }

        } catch (err) {
            setError(err.message || "An unexpected error occurred. Please try again.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full">
            <textarea 
                className="w-full flex-grow p-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-50 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition text-xl" 
                placeholder="Start typing or paste your text here to get a summary..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                rows={5}
            ></textarea>
            <button 
                onClick={handleTextAnalysis}
                disabled={isLoading}
                className="mt-4 w-full text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300 text-lg flex items-center justify-center disabled:cursor-not-allowed font-poppins"
                style={{ backgroundColor: isLoading ? '#fb7185' : '#88304E' }}
                onMouseEnter={e => { if (!isLoading) e.currentTarget.style.backgroundColor = '#6d263d'; }}
                onMouseLeave={e => { if (!isLoading) e.currentTarget.style.backgroundColor = '#88304E'; }}
            >
                {isLoading ? <><LoadingSpinner /> Processing...</> : 'Analyze Text'}
            </button>
            {error && <p className="text-red-500 text-lg mt-2">{error}</p>}
            {outputText && (
                <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-700/50 rounded-lg">
                    <h3 className="font-semibold text-slate-800 dark:text-slate-200 mb-2 font-poppins">Analysis Result:</h3>
                    <p className="text-slate-700 dark:text-slate-300 text-xl whitespace-pre-wrap">{outputText}</p>
                </div>
            )}
        </div>
    );
};


// --- OTHER INPUT AREAS ---
const AudioInputArea = () => (
    <div className="flex flex-col space-y-3">
        <button className="w-full bg-slate-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-slate-600 dark:bg-slate-600 dark:hover:bg-slate-500 transition-colors duration-300 flex items-center justify-center text-lg font-poppins">
            Record Audio
        </button>
        <button className="w-full bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-lg hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 transition-colors duration-300 text-lg font-poppins">
            Upload File
        </button>
    </div>
);

const VideoInputArea = () => (
     <div className="flex flex-col space-y-3">
        <button className="w-full bg-slate-500 text-white font-semibold py-3 px-4 rounded-lg hover:bg-slate-600 dark:bg-slate-600 dark:hover:bg-slate-500 transition-colors duration-300 flex items-center justify-center text-lg font-poppins">
            Record Video
        </button>
        <button className="w-full bg-slate-200 text-slate-700 font-semibold py-3 px-4 rounded-lg hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-200 dark:hover:bg-slate-600 transition-colors duration-300 text-lg font-poppins">
            Upload File
        </button>
    </div>
);

const DocumentInputArea = () => {
    const [isDragging, setIsDragging] = useState(false);
    const [fileName, setFileName] = useState('');

    const handleDragEnter = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(true); };
    const handleDragLeave = (e) => { e.preventDefault(); e.stopPropagation(); setIsDragging(false); };
    const handleDragOver = (e) => { e.preventDefault(); e.stopPropagation(); };
    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        const files = e.dataTransfer.files;
        if (files && files.length > 0) { setFileName(files[0].name); }
    };
    const handleFileChange = (e) => {
        const files = e.target.files;
        if (files && files.length > 0) { setFileName(files[0].name); }
    }

    return (
        <div 
            className={`flex-grow flex flex-col items-center justify-center text-center p-4 border-2 border-dashed rounded-lg transition-colors duration-300 ${isDragging ? 'border-rose-600 bg-rose-50 dark:border-rose-500 dark:bg-rose-900/20' : 'border-slate-300 dark:border-slate-600'}`}
            onDragEnter={handleDragEnter} onDragLeave={handleDragLeave} onDragOver={handleDragOver} onDrop={handleDrop}
        >
            <input type="file" id="file-upload" className="hidden" onChange={handleFileChange} />
            <UploadIcon />
            {fileName ? (
                 <p className="text-xl font-medium text-slate-700 dark:text-slate-300">{fileName}</p>
            ) : (
                <p className="text-slate-500 dark:text-slate-400 text-xl">
                    Drag & drop or <label htmlFor="file-upload" className="font-semibold cursor-pointer hover:underline text-rose-800 dark:text-rose-400">browse</label>
                </p>
            )}
            <p className="text-lg text-slate-400 dark:text-slate-500 mt-1">PDF, DOCX, TXT</p>
        </div>
    );
};


// --- MAIN APP COMPONENT ---
export default function App() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const inputCards = [
        { icon: <TextIcon />, iconBgColor: 'bg-rose-100 dark:bg-rose-900/50', title: 'Text Input', description: 'Paste or type any text to get a quick summary. Perfect for articles, emails, or reports.', content: <TextInputArea /> },
        { icon: <AudioIcon />, iconBgColor: 'bg-slate-100 dark:bg-slate-700', title: 'Audio Input', description: 'Upload an audio file or record directly. Ideal for podcasts, interviews, or voice notes.', content: <AudioInputArea /> },
        { icon: <VideoIcon />, iconBgColor: 'bg-slate-100 dark:bg-slate-700', title: 'Video Input', description: 'Upload a video file or use your camera. Great for presentations, tutorials, or recordings.', content: <VideoInputArea /> },
        { icon: <DocumentIcon />, iconBgColor: 'bg-slate-100 dark:bg-slate-700', title: 'Document Input', description: 'Upload PDFs, DOCX, or other text-based files for analysis or processing.', content: <DocumentInputArea /> },
    ];

    return (
        <>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=Annie+Use+Your+Telescope&family=Poppins:wght@400;500;600;700;800&display=swap');
                    body {
                        font-family: 'Annie Use Your Telescope', cursive;
                    }
                    .font-poppins {
                        font-family: 'Poppins', sans-serif;
                    }
                `}
            </style>
            <div className="bg-slate-50 dark:bg-gray-900 min-h-screen text-slate-800 dark:text-slate-200">
                {/* Header */}
                <div className="sticky top-0 z-50 p-4">
                    <header className="bg-white/70 dark:bg-gray-900/70 backdrop-blur-lg rounded-2xl shadow-lg ring-1 ring-black ring-opacity-5">
                        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                            <div>
                                <h1 className="text-4xl font-extrabold tracking-tight font-poppins">
                                   <span className="bg-clip-text text-transparent" style={{backgroundImage: 'linear-gradient(to right, #88304E, #C76B89)'}}>
                                        InsightSyn
                                   </span>
                                </h1>
                                <p className="text-slate-500 dark:text-slate-400 mt-1 text-2xl">Your AI-powered solution for content analysis.</p>
                            </div>
                            <button onClick={toggleTheme} className="p-2 rounded-full text-slate-500 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-rose-500 focus:ring-offset-slate-50 dark:focus:ring-offset-gray-900">
                               {theme === 'light' ? <MoonIcon /> : <SunIcon />}
                            </button>
                        </div>
                    </header>
                </div>

                {/* Main Content */}
                <main className="container mx-auto px-6 pb-12">
                     <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl font-poppins">One Platform, Endless Insights</h2>
                        <p className="mt-4 max-w-3xl mx-auto text-2xl text-slate-600 dark:text-slate-400">
                            Transform your raw text, audio, video, and documents into structured, actionable data. Choose an input method to get started.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {inputCards.map((card, index) => (
                            <InputCard 
                                key={index}
                                icon={card.icon}
                                iconBgColor={card.iconBgColor}
                                title={card.title}
                                description={card.description}
                            >
                                {card.content}
                            </InputCard>
                        ))}
                    </div>
                </main>
            </div>
        </>
    );
}
