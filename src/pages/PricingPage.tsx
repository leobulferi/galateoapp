import React from 'react';
import { Header } from '../components/Layout/Header';
import { LegalFooter } from '../components/Layout/LegalFooter';
import { Gift, Check, Star } from 'lucide-react';

const plans = [
  {
    name: "Standard",
    price: "€3",
    period: "per date",
    description: "Perfect for casual daters",
    features: [
      "First date completely free",
      "Pay per date afterwards",
      "Full AI matching system",
      "Enhanced profile features",
      "Priority support"
    ],
    link: null // Nessun link per il piano Standard
  },
  {
    name: "Premium Monthly",
    price: "€19.99",
    period: "per month",
    popular: true,
    description: "Best value for active daters",
    features: [
      "First date completely free",
      "Unlimited dates",
      "Advanced AI preferences",
      "Priority matching",
      "Exclusive locations",
      "VIP events access"
    ],
    link: "https://buy.stripe.com/test_9AQdRudvx6Yw9iw144" // Link Stripe Premium Monthly
  },
  {
    name: "Premium Annual",
    price: "€169.99",
    period: "per year",
    description: "Maximum savings for committed daters",
    features: [
      "First date completely free",
      "Unlimited dates all year",
      "Advanced AI preferences",
      "Priority matching",
      "Exclusive locations",
      "VIP events access",
      "Save over 30%"
    ],
    link: "https://buy.stripe.com/test_6oE9BefDFgz62U84gh" // Link Stripe Premium Annual
  }
];

export function PricingPage() {
  const handleRedirect = (link) => {
    if (link) {
      console.log(`Redirecting to: ${link}`); // Debug per assicurarsi che il click funzioni
      window.location.href = link; // Reindirizza alla pagina di pagamento di Stripe
    } else {
      alert("This plan does not have a payment link.");
    }
  };

  return (
    <div className="min-h-screen bg-background text-white">
      <Header />
      
      <main className="pt-24 pb-16">
        {/* Free First Date Banner */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full 
                       bg-white/5 border border-gold/30 backdrop-blur-sm mb-8">
            <Gift className="w-5 h-5 text-gold" />
            <span className="text-white font-medium">
              Everyone starts with a free first date - No credit card required
            </span>
          </div>
          
          <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gold-light via-gold 
                       to-gold-dark bg-clip-text text-transparent">
            Choose Your Plan
          </h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Find the perfect plan that matches your dating style
          </p>
        </div>

        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative group rounded-2xl p-8 transition-all duration-300 
                         flex flex-col justify-between
                         ${plan.popular
                           ? 'bg-white/10 border-white/20'
                           : 'bg-white/5 border-white/10'} 
                         border backdrop-blur-sm hover:scale-105`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full 
                               bg-gradient-to-r from-gold-light via-gold to-gold-dark text-background 
                               text-sm font-medium flex items-center gap-1">
                    <Star className="w-4 h-4" />
                    Most Popular
                  </div>
                )}

                <div>
                  <div className="text-center mb-8">
                    <h3 className="text-xl font-semibold text-white mb-2">{plan.name}</h3>
                    <div className="mb-2">
                      <span className="text-3xl font-bold text-white">{plan.price}</span>
                      <span className="text-white/60 text-sm"> {plan.period}</span>
                    </div>
                    <p className="text-white/60">{plan.description}</p>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={feature} className="flex items-center gap-3 text-white/80">
                        <Check className={`w-5 h-5 ${index === 0 ? 'text-gold animate-pulse' : 'text-gold'}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleRedirect(plan.link)}
                  className={`w-full py-3 rounded-xl font-medium transition-all duration-300
                           ${plan.popular
                             ? 'bg-gradient-to-r from-gold-light via-gold to-gold-dark text-background hover:shadow-[0_0_20px_rgba(212,175,55,0.3)]'
                             : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </main>

      <LegalFooter />
    </div>
  );
}
