import Link from "next/link";
import { BookOpen, Clock, Wallet, Search, CalendarCheck, GraduationCap, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Suspense } from "react";
import { getRooms } from "./lib/action";
import RoomCard from "@/component/UI/card/RoomCard";

const features = [
  {
    icon: BookOpen,
    title: "Quiet Environment",
    description: "Enjoy a peaceful and distraction-free environment to focus on your studies."
  },
  {
    icon: Clock,
    title: "Flexible Booking",
    description: "Book your preferred study room whenever you need it, at your convenience."
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
    description: "Find comfortable study spaces at affordable prices that fit your budget."
  }
];

const steps = [
  {
    icon: Search,
    number: "01",
    title: "Explore Rooms",
    description: "Browse available study rooms and find the perfect space for your needs."
  },
  {
    icon: CalendarCheck,
    number: "02",
    title: "Book Your Seat",
    description: "Choose your preferred room and reserve your study space easily."
  },
  {
    icon: GraduationCap,
    number: "03",
    title: "Start Studying",
    description: "Enjoy a comfortable environment and focus on achieving your goals."
  }
];

// All Rooms Section
async function RoomsSection() {
  const result = await getRooms();
  const rooms = result?.data || [];

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">

        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold">Explore Our Study Rooms</h2>
          <p className="text-gray-500 mt-3">Find the perfect space for your study and productivity.</p>
        </div>

        {/* Rooms Grid */}
        {rooms.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {rooms.map((room) => (
              <RoomCard key={room._id} room={room}></RoomCard>
            ))}

          </div>
        ) : (
          <p className="text-center text-gray-500 py-10">No rooms available!</p>
        )}

        {/* View All Rooms Button */}
        <div className="text-center mt-10">
          <Link href="/rooms" className="inline-block border border-green-800 text-green-800 px-6 py-3 rounded-lg hover:bg-green-800 hover:text-white transition">
            View All Rooms
          </Link>
        </div>

      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main>

      {/* Hero Section */}
      <section className="bg-linear-to-br from-green-50 via-white to-emerald-100">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <span className="mb-5 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-800">
              Your Perfect Study Space
            </span>

            <h1 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              Find Your Perfect
              <span className="text-green-800"> Study Room</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-7 text-gray-600 md:text-lg">
              Discover comfortable and peaceful study spaces.
              Browse and book your ideal room to make every
              study session more productive.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/rooms" className="flex items-center gap-2 rounded-lg bg-green-800 px-6 py-3 font-semibold text-white transition hover:bg-green-900">
                Explore Rooms <ArrowRight size={18} />
              </Link>

              <Link href="/register" className="rounded-lg border border-green-800 px-6 py-3 font-semibold text-green-800 transition hover:bg-green-50">
                Get Started
              </Link>
            </div>
          </div>

          <div className="relative">
            <Image src="https://i.ibb.co/Xf6dWcWf/Screenshot-2026-12-19-101302.png" alt="Programming Books" width={1200} height={800} priority className="h-[87.5px] w-full rounded-2xl object-cover shadow-xl md:h-[112.5px]" />

            <div className="absolute -bottom-5 -left-4 rounded-xl bg-white p-4 shadow-lg md:-left-8">
              <p className="text-sm font-semibold text-gray-900">A Better Place to Study</p>
              <p className="mt-1 text-xs text-gray-500">Focus • Learn • Achieve</p>
            </div>
          </div>
        </div>
      </section>

      {/* All Rooms Section with Suspense */}
      <Suspense fallback={
        <section className="py-16 text-center">
          <p className="text-gray-500">Loading Study Rooms...</p>
        </section>
      }>
        <RoomsSection />
      </Suspense>

      {/* Why Choose StudyNook */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-green-800">WHY STUDYNOOK</span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              Why Choose StudyNook?
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Everything you need for a comfortable and productive study experience.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {features.map((feature, index) => {
              const Icon = feature.icon;

              return (
                <div key={index} className="rounded-xl border border-gray-100 bg-gray-50 p-8 transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-green-100 text-green-800">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>

                  <p className="mt-3 leading-7 text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-green-800">SIMPLE PROCESS</span>

            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-4xl">
              How It Works
            </h2>

            <p className="mt-4 leading-7 text-gray-600">
              Booking your perfect study space is simple and easy.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative rounded-xl bg-white p-8 text-center shadow-sm">
                  <span className="absolute right-5 top-4 text-4xl font-bold text-green-100">{step.number}</span>

                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-800">
                    <Icon size={30} />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>

                  <p className="mt-3 leading-7 text-gray-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="bg-green-900 px-6 py-20 text-center">
        <div className="mx-auto max-w-3xl">

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Ready to Find Your Study Space?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-green-100">
            Take the next step towards a better study experience.
            Find a comfortable space and make your study time count.
          </p>

          <Link href="/rooms" className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 font-semibold text-green-900 transition hover:bg-green-50">
            Explore Rooms <ArrowRight size={18} />
          </Link>

        </div>
      </section>

    </main>
  );
}