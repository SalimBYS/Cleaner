"use client"

import Image from "next/image"
import { useState } from "react"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setIsMenuOpen(false)
  }

  return (
    <>
      {/* Header with Logo */}
      <header className="fixed top-0 w-full bg-white/95 backdrop-blur-md shadow-md z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Gemini_Generated_Image_r4olw2r4olw2r4ol-Photoroom-dmdHXxXTIH99nOjgdUJAB29AgTJShJ.png"
              alt="One Wave Logo"
              width={50}
              height={50}
              className="w-12 h-12"
            />
            <div className="hidden sm:flex flex-col">
              <span className="font-bold text-teal-600 text-lg">ONE WAVE</span>
              <span className="text-xs text-teal-500">A Cleaner Tomorrow</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex gap-8">
            <button onClick={() => scrollToSection("home")} className="text-gray-700 hover:text-teal-600 transition">
              Home
            </button>
            <button onClick={() => scrollToSection("about")} className="text-gray-700 hover:text-teal-600 transition">
              About
            </button>
            <button onClick={() => scrollToSection("actions")} className="text-gray-700 hover:text-teal-600 transition">
              Actions
            </button>
            <button onClick={() => scrollToSection("contact")} className="text-gray-700 hover:text-teal-600 transition">
              Contact
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-gray-700 hover:text-teal-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 px-4 py-4">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left py-2 text-gray-700 hover:text-teal-600"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="block w-full text-left py-2 text-gray-700 hover:text-teal-600"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("actions")}
              className="block w-full text-left py-2 text-gray-700 hover:text-teal-600"
            >
              Actions
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left py-2 text-gray-700 hover:text-teal-600"
            >
              Contact
            </button>
          </div>
        )}
      </header>

      {/* Hero Section with Billboard */}
      <section id="home" className="pt-24 min-h-screen flex items-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-blue-50 to-green-50 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
          {/* Left Content */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
                Join the Wave for a <span className="text-teal-600">Cleaner Beach</span>
              </h1>
              <p className="text-lg text-gray-600 text-pretty">
                Together, we can protect our coasts and build a cleaner tomorrow. Be part of Changer's – One Wave
                movement in Tunisia.
              </p>
            </div>

            <div className="flex gap-4 flex-wrap">
              <button
                onClick={() => scrollToSection("contact")}
                className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition shadow-lg hover:shadow-xl"
              >
                Join Us
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className="px-8 py-3 border-2 border-teal-600 text-teal-600 hover:bg-teal-50 font-semibold rounded-lg transition"
              >
                Learn More
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white/80 backdrop-blur p-4 rounded-lg shadow">
                <div className="text-2xl font-bold text-teal-600">100+</div>
                <div className="text-sm text-gray-600">Beach Clean-ups</div>
              </div>
              <div className="bg-white/80 backdrop-blur p-4 rounded-lg shadow">
                <div className="text-2xl font-bold text-green-600">500+</div>
                <div className="text-sm text-gray-600">Volunteers Joined</div>
              </div>
            </div>
          </div>

          {/* Right - Billboard Image */}
          <div className="flex justify-center items-center">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Blllboard.png-NGgIrW3VJQY9nOg86osu28ey0ROXeX.jpeg"
              alt="Beach Clean Up Billboard - One Wave Movement"
              width={400}
              height={500}
              className="w-full max-w-md h-auto rounded-2xl shadow-2xl hover:shadow-3xl transition duration-300"
              priority
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Changer's – One Wave</h2>
            <div className="w-20 h-1 bg-teal-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                Changer's – One Wave is a Tunisian youth initiative dedicated to protecting Radès Beach through
                education, volunteer clean-ups, and cooperation with NGOs and municipalities.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                We believe that small actions, when multiplied by many passionate individuals, can create significant
                environmental change. Our mission is to create a cleaner tomorrow for all.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gradient-to-br from-teal-100 to-blue-100 p-8 rounded-xl">
                <div className="text-3xl font-bold text-teal-600 mb-2">🌊</div>
                <h3 className="font-bold text-gray-900">Ocean Focus</h3>
                <p className="text-sm text-gray-600">Protecting coastal ecosystems</p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-teal-100 p-8 rounded-xl">
                <div className="text-3xl font-bold text-green-600 mb-2">🌱</div>
                <h3 className="font-bold text-gray-900">Youth Led</h3>
                <p className="text-sm text-gray-600">Empowering young changemakers</p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-teal-100 p-8 rounded-xl">
                <div className="text-3xl font-bold text-blue-600 mb-2">🤝</div>
                <h3 className="font-bold text-gray-900">Community</h3>
                <p className="text-sm text-gray-600">Building partnerships locally</p>
              </div>
              <div className="bg-gradient-to-br from-lime-100 to-green-100 p-8 rounded-xl">
                <div className="text-3xl font-bold text-lime-600 mb-2">🌍</div>
                <h3 className="font-bold text-gray-900">Impact</h3>
                <p className="text-sm text-gray-600">Creating real environmental change</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Actions Section */}
      <section id="actions" className="py-20 bg-gradient-to-br from-teal-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What We Do</h2>
            <div className="w-20 h-1 bg-teal-600 mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Awareness Card */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
              <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Awareness</h3>
              <p className="text-gray-600">
                Workshops, school campaigns, and community education to raise awareness about marine conservation and
                sustainable practices.
              </p>
            </div>

            {/* Beach Clean-ups Card */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🏖️</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Beach Clean-ups</h3>
              <p className="text-gray-600">
                Monthly organized clean-up events at Radès Beach bringing together volunteers to remove plastic and
                debris from our precious coastline.
              </p>
            </div>

            {/* Partnerships Card */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Partnerships</h3>
              <p className="text-gray-600">
                Collaborating with Plages Propres, local NGOs, and municipalities to amplify our impact and ensure
                sustainable environmental protection.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Environmental Commitment</h2>

          <p className="text-lg text-gray-700 mb-8 leading-relaxed">
            We act under national and international standards such as the Barcelona and MARPOL Conventions, and Tunisian
            laws on environment, water, and waste. Our commitment goes beyond compliance—it's about creating real,
            measurable impact.
          </p>

          <div className="bg-gradient-to-r from-teal-500 to-green-500 rounded-2xl p-8 md:p-12 text-white shadow-lg">
            <p className="text-2xl md:text-3xl font-bold italic mb-4 text-pretty">
              "Small actions, when multiplied by many, can change the world."
            </p>
            <p className="text-lg opacity-90">— The One Wave Movement</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Join the Movement!</h2>
            <p className="text-lg text-gray-600">Be part of the wave – A Cleaner Tomorrow</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {/* Email */}
            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">✉️</div>
              <h3 className="font-bold text-gray-900 mb-2">Email</h3>
              <a href="https://mail.google.com" className="text-teal-600 hover:underline">
                changers.tn@gmail.com
              </a>
            </div>

            {/* Instagram */}
            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">📱</div>
              <h3 className="font-bold text-gray-900 mb-2">Instagram</h3>
              <a
                href="https://www.instagram.com/waveofchange7"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-600 hover:underline"
              >
                @ChangersTN
              </a>
            </div>

            {/* Location */}
            <div className="bg-white rounded-lg shadow-md p-6 text-center hover:shadow-lg transition">
              <div className="text-4xl mb-3">📍</div>
              <h3 className="font-bold text-gray-900 mb-2">Location</h3>
              <a 
              href="https://maps.app.goo.gl/AU8VHN9LJsjGxZpz9"
              target="_blank"
              rel="noopener noreferrer"
              className="text-teal-600 hover:underline">Radès Beach, Tunisia</a>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-white rounded-xl shadow-lg p-8 space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Name</label>
              <input
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-600 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Email</label>
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-600 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-900 mb-2">Message</label>
              <textarea
                placeholder="Tell us how you'd like to get involved..."
                rows={5}
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-teal-600 transition"
              />
            </div>

            <button
              type="submit"
              className="w-full px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition shadow-lg hover:shadow-xl"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-teal-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-lg font-semibold mb-2">Be part of the wave – A Cleaner Tomorrow</p>
          <p className="text-teal-200">© 2025 Changer's – One Wave | Protecting Radès Beach, Tunisia</p>
          <div className="mt-4 flex justify-center gap-4">
            <a href="https://instagram.com/ChangersTN" className="text-teal-200 hover:text-white transition">
              Instagram
            </a>
            <a href="mailto:changers.tn@gmail.com" className="text-teal-200 hover:text-white transition">
              Email
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
