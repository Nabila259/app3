 // src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-gray-50 text-gray-800 relative overflow-hidden">
      {/* Floating Icons */}
      <div className="fixed top-1/3 left-4 animate-bounce z-50">
        <a href="#home" className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">🏠</a>
      </div>
      <div className="fixed top-1/2 right-4 animate-pulse z-50">
        <a href="#contact" className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">📞</a>
      </div>
      <div className="fixed bottom-1/3 right-4 animate-bounce z-50">
        <a href="#about" className="bg-indigo-600 text-white p-3 rounded-full shadow-lg hover:opacity-80">💡</a>
      </div>

      {/* Hero Section */}
      <section
        id="home"
        className="h-screen flex flex-col items-center justify-center text-center px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white"
      >
        <h1 className="text-5xl font-extrabold mb-4">Technology Hub 💻</h1>
        <p className="text-lg max-w-2xl mb-6">
          Explore the future with cutting-edge technology, AI, and digital solutions.
        </p>
        <a
          href="#services"
          className="bg-white text-indigo-600 px-6 py-3 rounded-full font-semibold shadow hover:bg-gray-200 transition"
        >
          Discover More
        </a>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Our Tech Services</h2>
          <p className="text-gray-500 mb-12">We deliver innovative technology solutions for businesses worldwide.</p>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🤖 Artificial Intelligence</h3>
              <p>AI-powered automation, data analysis, and smart solutions.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">☁️ Cloud Computing</h3>
              <p>Secure, scalable, and flexible cloud services for your business.</p>
            </div>
            <div className="p-6 bg-gray-100 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">🔒 Cyber Security</h3>
              <p>Protect your digital assets with cutting-edge security solutions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-6 bg-gray-100">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Latest Products</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">📱 Smart Devices</h3>
              <p>Revolutionary IoT and smart gadgets for everyday life.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">⚡ 5G Solutions</h3>
              <p>Next-gen connectivity for faster and smarter communication.</p>
            </div>
            <div className="p-6 bg-white rounded-xl shadow hover:shadow-lg">
              <h3 className="font-semibold text-lg mb-2">🕶️ AR/VR</h3>
              <p>Immersive augmented and virtual reality experiences.</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">About Us</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            We are a team of passionate innovators building futuristic solutions with AI, cloud, IoT, and emerging technologies.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="mb-8 text-gray-600">Have a project in mind? Let’s connect and create the future together.</p>

          {/* Contact Info */}
          <div className="mb-10 space-y-2">
            <p className="text-lg">📧 Email: <a href="mailto:info@techhub.com" className="text-indigo-600">info@techhub.com</a></p>
            <p className="text-lg">📱 Phone: <a href="tel:+1234567890" className="text-indigo-600">+1 234 567 890</a></p>
          </div>

          {/* Contact Form */}
          <form className="grid gap-4 max-w-xl mx-auto">
            <input type="text" placeholder="Your Name" className="border border-gray-400 p-3 rounded-lg w-full" />
            <input type="email" placeholder="Your Email" className="border border-gray-400 p-3 rounded-lg w-full" />
            <textarea placeholder="Your Message" rows={4} className="border border-gray-400 p-3 rounded-lg w-full"></textarea>
            <button type="submit" className="bg-indigo-600 text-white py-3 px-6 rounded-full hover:bg-indigo-700 transition">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-indigo-600 text-white py-6 text-center space-y-2">
        <p>© {new Date().getFullYear()} Technology Hub. All rights reserved.</p>
        <p>📧 info@techhub.com | 📱 +1 234 567 890</p>
      </footer>
    </main>
  );
}
