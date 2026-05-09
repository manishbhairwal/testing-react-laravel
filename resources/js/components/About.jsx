import React from "react";

const About = () => {
    return (
        <div className="max-w-screen-xl mx-auto px-6 py-12">
            {/* Hero */}
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold mb-3">About Us</h1>
                <p className="text-gray-500 text-lg">Your ultimate destination for premium footwear</p>
            </div>

            {/* Content */}
            <div className="grid md:grid-cols-2 gap-10 items-center mb-12">
                <div>
                    <h2 className="text-2xl font-semibold mb-4">Who We Are</h2>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Welcome to <span className="font-semibold text-black">ShoeVista</span>, your ultimate online destination for an extensive
                        range of high-quality footwear tailored to meet the needs of the entire
                        family. Located in the vibrant city of Gurgaon, Haryana, we are proud to
                        offer a curated selection of shoes from some of the most renowned brands
                        in the industry, including Adidas, Puma, and Skechers.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Our store is designed to provide a seamless shopping experience with a
                        diverse array of options for men, women, and kids.
                    </p>
                </div>
                <div className="bg-gray-50 rounded-2xl p-8 flex flex-col gap-4">
                    {[
                        { icon: "🚚", title: "Free Shipping", desc: "On all orders across India" },
                        { icon: "↩️", title: "Easy Returns", desc: "Refunds within 7 days" },
                        { icon: "💳", title: "Payment Options", desc: "COD, cards, mobile payments" },
                        { icon: "🎧", title: "24/7 Support", desc: "Always here to help" },
                    ].map((item) => (
                        <div key={item.title} className="flex items-center gap-4">
                            <span className="text-2xl">{item.icon}</span>
                            <div>
                                <p className="font-semibold">{item.title}</p>
                                <p className="text-gray-500 text-sm">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Our Mission */}
            <div className="bg-black text-white rounded-2xl p-10 text-center mb-12">
                <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                <p className="text-gray-300 leading-relaxed max-w-2xl mx-auto">
                    At ShoeVista, we understand that comfort and style go hand in hand.
                    Whether you're gearing up for a marathon, enjoying a casual stroll, or
                    simply seeking everyday comfort — our range includes something for every
                    occasion and preference.
                </p>
            </div>

            {/* Brands */}
            <div className="text-center">
                <h2 className="text-2xl font-semibold mb-6">Brands We Carry</h2>
                <div className="flex justify-center gap-8 flex-wrap">
                    {["Adidas", "Nike", "Puma", "Skechers"].map((brand) => (
                        <span
                            key={brand}
                            className="border border-gray-200 rounded-xl px-8 py-4 text-lg font-medium hover:shadow-md transition-shadow"
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
