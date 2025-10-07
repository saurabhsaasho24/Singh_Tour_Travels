'use client';

import Image from 'next/image';
import Link from 'next/link';
import SectionHeading from '../../components/SectionHeading';
import PageHeader from '../../components/PageHeader';

export default function AboutUsPage() {
    return (
        <main className="bg-white">
            {/* Banner using existing component */}
            <PageHeader
                title="About Singh Tour & Travel"
                subtitle="Your Trusted Travel Partner"
                breadcrumbs={[{ name: 'About Us', path: '/about' }]}
            />

            {/* About Section */}
            <section className="py-20 bg-gradient-to-br from-blue-50 to-gray-100">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                        {/* Left Content */}
                        <div className="space-y-8">
                            <SectionHeading
                                heading="We Are IATA Certified"
                                align='left'
                                subheading="Welcome to Singh Tour & Travel!"
                            />
                            <p className="text-gray-700 leading-relaxed max-w-prose">
                                We are delighted to be your premier travel companion for exploring the captivating beauty of California.
                                Whether you're a thrill-seeker yearning for adventure or a nature lover seeking tranquility, we have the perfect itinerary
                                to make your journey unforgettable. At Singh Tour & Travel, we craft personalized experiences tailored to your preferences.
                            </p>
                            <p className="text-gray-700 leading-relaxed max-w-prose">
                                With an abundance of natural landscapes, vibrant cities, and cultural gems, California offers an enchanting blend
                                of experiences. Immerse yourself in the glitz and glamour of Los Angeles, stroll along the iconic Golden Gate
                                Bridge in San Francisco, or indulge in wine tasting adventures in the picturesque Napa Valley. From the breathtaking
                                shores of the Pacific Coast to the awe-inspiring beauty of Yosemite National Park, we guide you to hidden gems and iconic landmarks.
                            </p>

                            <p className="text-gray-700 leading-relaxed max-w-prose">
                                Rest assured that your comfort and safety are our utmost priorities. We meticulously select accommodations, transportation,
                                and local partners who meet our stringent quality standards. With our attention to detail and commitment to excellence,
                                you can relax and enjoy every moment of your journey, knowing that we have taken care of everything.
                            </p>

                            <p className="text-gray-700 leading-relaxed max-w-prose">
                                Whether you're embarking on a solo adventure, traveling with loved ones, or organizing a corporate retreat, Singh Tour & Travel
                                is here to fulfill your travel dreams. Our wide range of services includes customized itineraries, group tours, luxury experiences, and much more.
                            </p>
                        </div>

                        {/* Right Content - Image */}
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                            <Image
                                src="/home/about-us.webp"
                                alt="About Singh Tour & Travel"
                                width={600}
                                height={600}
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Features / Stats Section */}
            <section className="py-16 bg-white">
                <div className="container mx-auto px-4">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">

                        <div>
                            <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">5000+ Happy Travelers</h3>
                            <p className="text-gray-600">Satisfied clients across the globe</p>
                        </div>

                        <div>
                            <div className="bg-yellow-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">10+ Years Experience</h3>
                            <p className="text-gray-600">Decade of travel excellence</p>
                        </div>

                        <div>
                            <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">Safe & Secure</h3>
                            <p className="text-gray-600">Your safety and comfort are our top priority</p>
                        </div>

                    </div>
                </div>
            </section>
        </main>
    );
}
