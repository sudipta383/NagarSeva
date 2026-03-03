import Link from 'next/link';
import { Navbar } from '@/components/navbar';

export default function HomePage() {
    return (
        <>
            <Navbar />
            <main>
                <section className="hero-section">
                    <div className="max-w-5xl mx-auto px-6 py-24 text-center">
                        <h1 className="text-5xl font-bold mb-6 leading-tight text-white">
                            Your City, Your Voice
                        </h1>
                        <p className="text-xl max-w-2xl mx-auto mb-10" style={{ color: '#bfdbfe' }}>
                            Report civic issues, track their resolution, and help make your neighborhood better.
                            NagarSeva connects citizens directly with municipal authorities.
                        </p>
                        <div className="flex items-center justify-center gap-4">
                            <Link href="/register" className="btn-primary">
                                Get Started
                            </Link>
                            <Link href="/complaints" className="btn-outline">
                                View Complaints
                            </Link>
                        </div>
                    </div>
                </section>

                <section className="max-w-5xl mx-auto px-6 py-20">
                    <h2 className="text-3xl font-bold text-center mb-12" style={{ color: '#111827' }}>How It Works</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: '📝', title: 'Report an Issue', desc: 'Submit a complaint with details, photos, and location. It takes less than 2 minutes.' },
                            { icon: '🔍', title: 'Track Progress', desc: 'Follow your complaint in real-time. Get updates when officials respond or resolve it.' },
                            { icon: '✅', title: 'See Results', desc: 'Watch your city improve. View ward-wise analytics and resolution stats.' },
                        ].map((item) => (
                            <div key={item.title} className="text-center p-6 rounded-2xl bg-white border border-gray-200 hover:shadow-lg transition-shadow">
                                <span className="text-4xl mb-4 block">{item.icon}</span>
                                <h3 className="text-lg font-semibold mb-2" style={{ color: '#111827' }}>{item.title}</h3>
                                <p className="text-sm leading-relaxed" style={{ color: '#6b7280' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="cta-section">
                    <div className="max-w-5xl mx-auto px-6 text-center">
                        <h2 className="text-2xl font-bold mb-4 text-white">Ready to make a difference?</h2>
                        <p className="mb-8" style={{ color: '#9ca3af' }}>Join thousands of citizens actively improving their neighborhoods.</p>
                        <Link href="/register" className="btn-blue">
                            Create Free Account
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}
