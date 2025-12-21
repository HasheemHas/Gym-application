import React from 'react';
import { ShoppingBag, Search } from 'lucide-react';

const Shop = () => {
    const products = [
        { id: 1, name: 'GYMX Pro Whey', price: '$59.99', image: 'via.placeholder.com/300', category: 'Supplements' },
        { id: 2, name: 'Performance Tee', price: '$29.99', image: 'via.placeholder.com/300', category: 'Apparel' },
        { id: 3, name: 'Lifting Straps', price: '$14.99', image: 'via.placeholder.com/300', category: 'Gear' },
        { id: 4, name: 'Pre-Workout Ignite', price: '$39.99', image: 'via.placeholder.com/300', category: 'Supplements' },
        { id: 5, name: 'Shaker Bottle', price: '$9.99', image: 'via.placeholder.com/300', category: 'Accessories' },
        { id: 6, name: 'Gym Hoodie', price: '$49.99', image: 'via.placeholder.com/300', category: 'Apparel' },
    ];

    return (
        <div className="pt-24 pb-12 animate-fade-in">
            <div className="flex justify-between items-center mb-10">
                <div>
                    <h1 className="text-4xl font-black mb-2">SHOP</h1>
                    <p className="text-gray-400">Premium Gear for Elite Athletes</p>
                </div>
                <div className="relative">
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="bg-white/5 border border-white/10 rounded-full py-2 px-4 pl-10 focus:outline-none focus:border-primary w-64"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-500" size={18} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {products.map((product) => (
                    <div key={product.id} className="bg-white/5 rounded-2xl overflow-hidden hover:transform hover:-translate-y-1 transition duration-300 group border border-white/10">
                        <div className="h-64 bg-gray-800 relative flex items-center justify-center">
                            <ShoppingBag size={48} className="text-gray-600 group-hover:text-primary transition" />
                            <div className="absolute top-4 left-4 bg-black/60 px-2 py-1 rounded text-xs text-white">
                                {product.category}
                            </div>
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold">{product.name}</h3>
                                <span className="text-primary font-bold text-lg">{product.price}</span>
                            </div>
                            <p className="text-gray-400 text-sm mb-4">High quality premium {product.category.toLowerCase()} for your workout needs.</p>
                            <button className="w-full py-3 bg-white/10 hover:bg-primary hover:text-black rounded-xl font-bold transition flex items-center justify-center gap-2">
                                <ShoppingBag size={18} /> Add to Cart
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Shop;
