import Link from "next/link";
import ExpertProfiles from "@/components/ExpertProfiles";

export default function DoctorsPage() {
  return (
    <main className="min-h-screen bg-[#F7F7F2]">
      {/* Back to Home Button */}
      <div className="mx-auto max-w-7xl px-5 pt-6 md:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#1F4E37] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#C9A227] hover:text-[#173B2B]"
        >
          ← Back to Home
        </Link>
      </div>

      <ExpertProfiles />
    </main>
  );
}