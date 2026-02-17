export default function TeamsSection() {
  return (
    <div className="min-h-screen w-full bg-transparent flex items-center justify-center px-6 md:px-12 lg:px-20">
      <div className="max-w-4xl w-full text-center space-y-6">
        <p className="text-sm md:text-base tracking-[0.3em] text-gray-400 uppercase">
          The people behind GDG RVU
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Meet the team that keeps
          <span className="block text-[#4285F4]">the community running.</span>
        </h2>
        <p className="text-base md:text-lg text-gray-300 max-w-2xl mx-auto">
          From organising events to mentoring juniors, our core team and volunteers make GDG RVU what it is.
          Explore the full team page to see who does what and connect with people working on the things you&apos;re
          excited about.
        </p>
        <div className="pt-4">
          <a
            href="/team"
            className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-black font-semibold shadow-lg hover:bg-gray-100 transition"
          >
            View full team
            <span className="ml-2 text-lg">↗</span>
          </a>
        </div>
      </div>
    </div>
  );
}
