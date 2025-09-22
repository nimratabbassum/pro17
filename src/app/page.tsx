// src/app/page.tsx

import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen bg-gray-50 py-16 px-6">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-gray-800">About Us</h1>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Ye Next.js + Tailwind CSS ka 13th design hai. Isme mission, vision aur team members section hai.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
        <div className="bg-white p-8 rounded-2xl shadow">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h2>
          <p className="text-gray-600">
            Hamara mission hai ke technology aur innovation ke zariye logon ki zindagi behtareen banai jaye.
          </p>
        </div>
        <div className="bg-white p-8 rounded-2xl shadow">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h2>
          <p className="text-gray-600">
            Hamari vision hai ek aisi digital duniya jahan har business aur insan online apni pehchan banaye.
          </p>
        </div>
      </div>

      {/* Team Members */}
      <div className="text-center mb-10">
        <h2 className="text-3xl font-extrabold text-gray-800">Meet Our Team</h2>
        <p className="text-gray-600 mt-2">Hamare dedicated aur talented members</p>
      </div>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Member 1 */}
        <div className="bg-white rounded-2xl shadow p-6 text-center hover:scale-105 transition">
          <img
            src="/flower.jpg"
            alt="Team Member"
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-xl font-bold text-gray-800">Ali Khan</h3>
          <p className="text-gray-600">CEO & Founder</p>
        </div>

        {/* Member 2 */}
        <div className="bg-white rounded-2xl shadow p-6 text-center hover:scale-105 transition">
          <img
            src="/rose2.jpg"
            alt="Team Member"
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-xl font-bold text-gray-800">Sara Ahmed</h3>
          <p className="text-gray-600">Lead Designer</p>
        </div>

        {/* Member 3 */}
        <div className="bg-white rounded-2xl shadow p-6 text-center hover:scale-105 transition">
          <img
            src="/rose.jpg"
            alt="Team Member"
            className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
          />
          <h3 className="text-xl font-bold text-gray-800">Bilal Hussain</h3>
          <p className="text-gray-600">Full Stack Developer</p>
        </div>
      </div>
    </main>
  );
};

export default Home;
