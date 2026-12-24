
"use client";

import { useState } from "react";

type Expert = {
  name: string;
  qualification: string;
  institution: string;
  certificate: string;
  certificateType: "image" | "pdf";
  description: string;
};

const experts: Expert[] = [
  {
    name: "Dr. Asha Devi",
    qualification: "B.A.M.S.",
    institution: "Babasaheb Bhimrao Ambedkar Bihar University",
    certificate: "/certificates/asha%20devi.jpeg",
    certificateType: "image",
    description: "Bachelor of Ayurvedic Medicine and Surgery."
  },
  {
    name: "Dr. Prajwal Mishra",
    qualification: "B.A.M.S.",
    institution: "Chaudhary Charan Singh University, Meerut",
    certificate: "/certificates/prajwalmishra.jpeg",
    certificateType: "image",
    description: "Bachelor of Ayurvedic Medicine and Surgery."
  },
  {
    name: "Dr. Himanshu Kumar",
    qualification: "B.A.M.S.",
    institution: "Chaudhary Charan Singh University, Meerut",
    certificate: "/certificates/Himanshukumar.pdf",
    certificateType: "pdf",
    description: "Bachelor of Ayurvedic Medicine and Surgery."
  },
  {
    name: "Garima Bharadwaj",
    qualification: "Diploma in Naturopathy & Yoga",
    institution: "Gandhi Smarak Prakritik Chikitsa Samiti",
    certificate: "/certificates/garima.jpeg",
    certificateType: "image",
    description: "Diploma in Naturopathy and Yoga."
  },
  {
    name: "Mukesh Kumar Maurya",
    qualification: "Diploma in Ayurvedic Diet & Nutrition",
    institution: "Arogyam Institute",
    certificate: "/certificates/mukesh%20kumar.jpeg",
    certificateType: "image",
    description: "Diploma in Ayurvedic Diet and Nutrition."
  },
  {
    name: "Lipakshi Singhal",
    qualification: "B.A.M.S. – Provisional Certificate",
    institution: "Chaudhary Charan Singh University, Meerut",
    certificate: "/certificates/Lipakshi.pdf",
    certificateType: "pdf",
    description: "B.A.M.S. provisional qualification certificate."
  }
];

export default function ExpertProfiles() {
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  console.log("Selected expert state:", selectedExpert);
  const [showCertificate, setShowCertificate] = useState(false);

  const closeModal = () => {
    setSelectedExpert(null);
    setShowCertificate(false);
  };

  return (
    <section
      id="experts"
      className="bg-[#F7F7F2] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">

        {/* SECTION HEADING */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#C9A227]">
            Meet Our Professionals
          </p>

          <h2 className="text-3xl font-bold text-[#1F4E37] md:text-5xl">
            Our Team of Healthcare Professionals
          </h2>

          <p className="mt-5 leading-8 text-[#6B756E]">
            Get to know the professionals associated with
            GoVedAmrit Herbals and explore their educational
            qualifications.
          </p>
        </div>

        {/* EXPERT CARDS */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {experts.map((expert, index) => (
            <div
              key={expert.name}
              className="group rounded-2xl border border-[#1F4E37]/10 bg-white p-8 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#C9A227]/40 bg-[#F7F7F2] text-4xl">
                {index < 3 || index === 5 ? "👨‍⚕️" : "🌿"}
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#C9A227]">
                Professional {String(index + 1).padStart(2, "0")}
              </p>

              <h3 className="text-xl font-bold text-[#1F4E37]">
                {expert.name}
              </h3>

              <p className="mt-3 min-h-12 text-sm leading-6 text-[#6B756E]">
                {expert.qualification}
              </p>

              <button
  type="button"
  onClick={() => {
    console.log("Profile clicked:", expert.name);
    setSelectedExpert(expert);
    setShowCertificate(false);
  }}
                className="mt-6 w-full rounded-full bg-[#1F4E37] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#C9A227] hover:text-[#173B2B]"
              >
                View Profile
              </button>
            </div>
          ))}
        </div>

        {/* DISCLAIMER */}
        <p className="mx-auto mt-10 max-w-3xl text-center text-xs leading-6 text-[#6B756E]">
          Professional qualifications are displayed for
          informational purposes. Please verify individual
          credentials and registration status where applicable.
        </p>
      </div>

      {/* PROFILE MODAL */}
      {selectedExpert && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedExpert.name} profile`}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-[#F7F7F2] p-6 shadow-2xl md:p-9"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={closeModal}
              aria-label="Close profile"
              className="absolute right-5 top-4 text-3xl text-[#1F4E37] hover:text-[#C9A227]"
            >
              &times;
            </button>

            {!showCertificate ? (
              <>
                <div className="mb-6 text-center">
                  <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-white text-4xl shadow-sm">
                    🌿
                  </div>

                  <h3 className="text-2xl font-bold text-[#1F4E37]">
                    {selectedExpert.name}
                  </h3>

                  <p className="mt-2 text-sm font-semibold text-[#B18A2B]">
                    {selectedExpert.qualification}
                  </p>
                </div>

                <div className="space-y-4 rounded-xl bg-white p-5">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
                      Educational Institution
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#1F4E37]">
                      {selectedExpert.institution}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#C9A227]">
                      Qualification Details
                    </p>
                    <p className="mt-2 text-sm leading-6 text-[#6B756E]">
                      {selectedExpert.description}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setShowCertificate(true)}
                  className="mt-6 w-full rounded-full bg-[#1F4E37] px-6 py-3 font-semibold text-white transition hover:bg-[#C9A227] hover:text-[#173B2B]"
                >
                  View Certificate
                </button>
              </>
            ) : (
              <>
                <h3 className="mb-5 pr-8 text-xl font-bold text-[#1F4E37]">
                  {selectedExpert.name} – Certificate
                </h3>

                {selectedExpert.certificateType === "pdf" ? (
                  <iframe
                    src={selectedExpert.certificate}
                    title={`${selectedExpert.name} certificate`}
                    className="h-[55vh] w-full rounded-lg border border-[#1F4E37]/20 bg-white"
                  />
                ) : (
                  <img
                    src={selectedExpert.certificate}
                    alt={`${selectedExpert.name} certificate`}
                    className="max-h-[55vh] w-full rounded-lg bg-white object-contain"
                  />
                )}

                <a
                  href={selectedExpert.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block text-center text-sm font-semibold text-[#1F4E37] underline"
                >
                  Open Certificate in New Tab
                </a>

                <button
                  onClick={() => setShowCertificate(false)}
                  className="mt-5 w-full rounded-full border border-[#1F4E37] px-6 py-3 font-semibold text-[#1F4E37] transition hover:bg-[#1F4E37] hover:text-white"
                >
                  ← Back to Profile
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
