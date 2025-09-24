"use client";
import Link from "next/link";

const services = [
  {
    title: "Artificial Intelligence",
    img: "https://picsum.photos/id/1011/600/400",
    desc: "Building AI-powered tools that transform industries and drive innovation.",
  },
  {
    title: "Cloud Computing",
    img: "https://picsum.photos/id/1005/600/400",
    desc: "Secure, scalable, and efficient cloud solutions for global businesses.",
  },
  {
    title: "Cybersecurity",
    img: "https://picsum.photos/id/1015/600/400",
    desc: "Protecting organizations from cyber threats with advanced security systems.",
  },
];

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h2 className="text-4xl font-bold text-center text-indigo-700 mb-10">
        ⚡ Our Services
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold text-indigo-600">
                {service.title}
              </h3>
              <p className="text-gray-600 mt-2">{service.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Link
          href="/"
          className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-2xl shadow-md hover:bg-indigo-700 transition"
        >
          ⬅️ Back to Home
        </Link>
      </div>
    </main>
  );
}
