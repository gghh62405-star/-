import React, { useState, useEffect, useMemo } from 'react';
import { type Point, calculateAngles } from './services/geometry';
import SphereDisplay from './components/SphereDisplay';
import Controls from './components/Controls';

// Initial state to demonstrate an angle sum close to 382 degrees
const INITIAL_POINTS = {
    A: [0, 89] as Point,
    B: [-101, 0] as Point,
    C: [101, 0] as Point,
};

const App: React.FC = () => {
    const [points, setPoints] = useState(INITIAL_POINTS);
    const [angles, setAngles] = useState({ angleA: 0, angleB: 0, angleC: 0, sum: 0 });

    useEffect(() => {
        const newAngles = calculateAngles(points.A, points.B, points.C);
        setAngles(newAngles);
    }, [points]);

    const handlePointChange = (vertex: 'A' | 'B' | 'C', newPoint: Point) => {
        setPoints(prevPoints => ({
            ...prevPoints,
            [vertex]: newPoint,
        }));
    };
    
    const memoizedSphereDisplay = useMemo(() => <SphereDisplay points={points} />, [points]);

    return (
        <main 
            className="bg-slate-900 text-gray-100 min-h-screen w-full flex flex-col items-center p-4 lg:p-8 font-sans overflow-x-hidden"
            style={{backgroundImage: 'radial-gradient(circle at top left, rgba(14, 116, 144, 0.1), transparent 30%), radial-gradient(circle at bottom right, rgba(202, 138, 4, 0.1), transparent 30%)'}}
        >
            <div className="w-full max-w-7xl">
                <header className="text-center mb-8">
                    <h1 className="text-4xl md:text-5xl font-black text-amber-400 tracking-tight">
                        متخيل المثلثات الكروية
                    </h1>
                    <p className="mt-2 text-lg text-gray-400 max-w-3xl mx-auto">
                        في الهندسة اللاإقليدية، يمكن أن يتجاوز مجموع زوايا المثلث 180 درجة. استكشف كيف يتم ذلك عن طريق تحريك الرؤوس على سطح الكرة.
                    </p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                    <div className="md:col-span-3 aspect-square bg-slate-800/50 rounded-2xl shadow-2xl p-2 relative ring-1 ring-slate-700">
                        {memoizedSphereDisplay}
                    </div>
                    <div className="md:col-span-2">
                        <Controls points={points} onPointChange={handlePointChange} angles={angles} />
                    </div>
                </div>

                <footer className="text-center mt-8 text-gray-500 text-sm">
                    <p>تم إنشاؤه باستخدام React و D3.js و Tailwind CSS. اسحب الكرة لتدويرها.</p>
                </footer>
            </div>
        </main>
    );
};

export default App;