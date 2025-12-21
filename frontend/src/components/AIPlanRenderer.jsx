import React from 'react';
import { CheckCircle, Clock, Info, Target, Zap, Activity } from 'lucide-react';

const AIPlanRenderer = ({ plan }) => {
    if (!plan || !plan.data) return null;
    const { type, data } = plan;

    if (type === 'diet') {
        return <DietPlanRenderer plan={data} />;
    } else if (type === 'workout') {
        return <WorkoutPlanRenderer plan={data} />;
    } else if (type === 'analyze') {
        return <AnalyzeRenderer plan={data} />;
    }
    return null;
};

const DietPlanRenderer = ({ plan }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 p-4 rounded-xl border border-green-500/30">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Activity className="text-green-400" />
                    {plan.title}
                </h3>
                <p className="text-sm text-gray-300 mt-1">{plan.advice}</p>
            </div>

            {/* Macros */}
            <div className="grid grid-cols-3 gap-4">
                {Object.entries(plan.macros).map(([key, value]) => (
                    <div key={key} className="bg-white/5 p-3 rounded-lg border border-white/10 text-center">
                        <span className="block text-xs uppercase text-gray-500 tracking-wider mb-1">{key}</span>
                        <span className="block text-lg font-black text-primary">{value}</span>
                    </div>
                ))}
            </div>

            {/* Metrics */}
            <div className="flex justify-between text-xs text-gray-400 bg-black/20 p-3 rounded-lg">
                <span>Target: <strong className="text-white">{plan.metrics.target_calories} kcal</strong></span>
                <span>TDEE: <strong className="text-white">{plan.metrics.tdee}</strong></span>
            </div>

            {/* Meals */}
            <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
                {plan.meals.map((meal, idx) => (
                    <div key={idx} className="bg-white/5 p-4 rounded-lg flex flex-col gap-2 hover:bg-white/10 transition">
                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                            <span className="font-bold text-white">{meal.name}</span>
                            <span className="text-xs text-green-400 font-mono">{meal.calories} kcal</span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            {meal.items.map((item, i) => (
                                <span key={i} className="px-2 py-1 bg-black/40 rounded text-xs text-gray-300 border border-white/5">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const WorkoutPlanRenderer = ({ plan }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-r from-purple-500/20 to-indigo-500/20 p-4 rounded-xl border border-purple-500/30">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Zap className="text-purple-400" />
                    {plan.title}
                </h3>
                <div className="flex gap-4 mt-2 text-xs text-gray-300">
                    <span className="flex items-center gap-1"><Clock size={12} /> {plan.duration}</span>
                    <span className="flex items-center gap-1"><Target size={12} /> {plan.level}</span>
                </div>
            </div>

            <p className="text-sm text-gray-400 italic bg-white/5 p-2 rounded border-l-2 border-primary">
                Note: {plan.note}
            </p>

            <div className="space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar">
                {/* Warmup */}
                <Section title="Warmup" items={plan.structure.warmup} color="text-yellow-400" />

                {/* Main Circuit */}
                <div className="space-y-2">
                    <h4 className="text-sm uppercase font-bold text-primary tracking-wider">Main Circuit</h4>
                    {plan.structure.circuit.map((exercise, idx) => (
                        <div key={idx} className="bg-white/5 p-3 rounded-lg flex justify-between items-center group hover:bg-white/10 transition">
                            <span className="font-bold text-white group-hover:text-primary transition">{exercise.name}</span>
                            <div className="text-right">
                                <span className="block text-xs text-gray-400">{exercise.sets} Sets</span>
                                <span className="block text-xs text-white font-mono">{exercise.reps}</span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Cooldown */}
                <Section title="Cooldown" items={plan.structure.cooldown} color="text-blue-400" />
            </div>
        </div>
    );
};

const Section = ({ title, items, color }) => (
    <div className="space-y-2">
        <h4 className={`text-sm uppercase font-bold ${color} tracking-wider`}>{title}</h4>
        <div className="flex flex-wrap gap-2">
            {items.map((item, idx) => (
                <span key={idx} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-300 flex items-center gap-1">
                    <CheckCircle size={10} className={color} /> {item}
                </span>
            ))}
        </div>
    </div>
);

const AnalyzeRenderer = ({ plan }) => {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 p-4 rounded-xl border border-blue-500/30">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    <Activity className="text-blue-400" />
                    {plan.title}
                </h3>
                <p className="text-sm text-gray-300 mt-1">{plan.summary}</p>
            </div>

            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2 text-[8px] uppercase font-bold text-blue-500 bg-blue-500/10">AI Health Scan</div>
                <span className="block text-4xl font-black text-primary mb-1">{plan.healthScore}%</span>
                <span className="text-xs text-gray-400 uppercase tracking-widest">Health & Consistency Score</span>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {plan.projections.map((proj, idx) => (
                    <div key={idx} className="bg-white/5 p-4 rounded-xl border border-white/10 flex justify-between items-center group">
                        <div>
                            <span className="block text-xs text-gray-500 font-bold uppercase">{proj.timeframe}</span>
                            <span className="block text-lg font-bold text-white group-hover:text-primary transition">{proj.prediction}</span>
                        </div>
                        <div className="text-right">
                            <span className="block text-[10px] text-gray-500 uppercase">Confidence</span>
                            <span className="block text-sm font-mono text-blue-400 italic">{proj.confidence}</span>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-black/20 p-4 rounded-xl border border-white/5">
                <h4 className="text-sm font-bold text-blue-300 mb-3 flex items-center gap-2 uppercase tracking-tighter">
                    <Info size={14} /> AI Recommendations
                </h4>
                <ul className="space-y-2">
                    {plan.recommendations.map((rec, i) => (
                        <li key={i} className="text-xs text-gray-400 flex items-start gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1" />
                            {rec}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AIPlanRenderer;
