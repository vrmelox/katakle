import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';

export default function PricingPage() {
    const plans = [
        {
            name: "Free",
            price: "$0",
            period: "/forever",
            description: "Perfect for exploring and learning basics.",
            features: [
                "Access to selected free courses",
                "Community support",
                "Mobile app access",
                "Basic progress tracking"
            ],
            missing: [
                "Certificates of completion",
                "Downloadable resources",
                "Instructor Q&A",
                "Graded assignments"
            ],
            cta: "Get Started",
            highlight: false
        },
        {
            name: "Pro",
            price: "$29",
            period: "/month",
            description: "Everything you need to master new skills.",
            features: [
                "Unlimited access to 2,000+ courses",
                "Professional Certificates",
                "Offline viewing",
                "Premium support",
                "Career services access",
                "Real-world projects"
            ],
            missing: [],
            cta: "Start Free Trial",
            highlight: true
        },
        {
            name: "Team",
            price: "$99",
            period: "/user/month",
            description: "Scale learning across your organization.",
            features: [
                "Everything in Pro",
                "Team progress analytics",
                "SSO Integration",
                "LMS Integration",
                "Custom learning paths",
                "Dedicated Success Manager"
            ],
            missing: [],
            cta: "Contact Sales",
            highlight: false
        }
    ];

    return (
        <div className="container mx-auto px-4 py-16 text-black">
            <div className="text-center space-y-4 mb-16">
                <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900">
                    Simple, transparent <span className="text-secondary bg-black px-2 rounded-lg">pricing</span>
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                    Choose the plan that's right for your learning journey.
                    No hidden fees. Cancel anytime.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                {plans.map((plan, index) => (
                    <div
                        key={index}
                        className={`relative p-8 rounded-3xl border ${plan.highlight
                                ? 'border-accent shadow-2xl scale-105 bg-white z-10'
                                : 'border-gray-200 shadow-lg bg-gray-50'
                            } flex flex-col transition-all duration-300 hover:shadow-xl`}
                    >
                        {plan.highlight && (
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                                Most Popular
                            </div>
                        )}

                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-900">{plan.name}</h3>
                            <p className="text-gray-500 mt-2 min-h-[50px]">{plan.description}</p>
                            <div className="mt-6 flex items-baseline">
                                <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                                <span className="text-gray-500 ml-2">{plan.period}</span>
                            </div>
                        </div>

                        <ul className="space-y-4 mb-8 flex-1">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3">
                                    <div className="bg-green-100 p-1 rounded-full">
                                        <CheckIcon className="text-green-600 text-sm" fontSize="small" />
                                    </div>
                                    <span className="text-gray-700 text-sm">{feature}</span>
                                </li>
                            ))}
                            {plan.missing.map((feature, i) => (
                                <li key={i} className="flex items-start gap-3 opacity-50">
                                    <div className="bg-red-50 p-1 rounded-full">
                                        <CloseIcon className="text-red-400 text-sm" fontSize="small" />
                                    </div>
                                    <span className="text-gray-500 text-sm">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            className={`w-full py-4 rounded-xl font-bold transition-all ${plan.highlight
                                    ? 'bg-accent text-white hover:bg-accent/90 shadow-lg hover:shadow-accent/30'
                                    : 'bg-white text-gray-900 border-2 border-gray-200 hover:border-gray-900 hover:bg-gray-50'
                                }`}
                        >
                            {plan.cta}
                        </button>
                    </div>
                ))}
            </div>

            <div className="mt-20 text-center space-y-8 bg-gray-900 text-white rounded-3xl p-12">
                <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
                <div className="grid md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto mt-8">
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg">Can I cancel anytime?</h3>
                        <p className="text-gray-400">Yes, you can cancel your subscription at any time. Your access will continue until the end of your billing period.</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg">Do you offer student discounts?</h3>
                        <p className="text-gray-400">Yes! Students with a valid .edu email address get 50% off the Pro plan.</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg">Is there a refund policy?</h3>
                        <p className="text-gray-400">We offer a 30-day money-back guarantee if you're not satisfied with our content.</p>
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-bold text-lg">Can I switch plans later?</h3>
                        <p className="text-gray-400">Absolutely. You can upgrade or downgrade your plan at any time from your account settings.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
