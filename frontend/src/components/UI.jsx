import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Button = ({ children, variant = 'primary', className, ...props }) => {
    const baseStyles = "px-6 py-3 rounded-full font-bold transition-all duration-300 transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2";
    const variants = {
        primary: "bg-primary text-black hover:bg-[#32e612] shadow-[0_0_20px_rgba(57,255,20,0.4)]",
        secondary: "bg-transparent border border-white/20 text-white hover:border-primary hover:text-primary",
        ghost: "bg-transparent text-gray-400 hover:text-white"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={twMerge(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </motion.button>
    );
};

export const GlassCard = ({ children, className }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={twMerge("glass p-6 rounded-2xl hover:border-primary/30 transition-colors", className)}
        >
            {children}
        </motion.div>
    );
};
