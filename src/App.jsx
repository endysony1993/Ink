import React from "react";

/* ================= DATA ================= */

const accept = [
  "Đầu phun còn tốt",
  "Chip còn hoạt động",
  "Chưa khoan nhiều lần",
  "Vỏ còn nguyên",
];

const reject = [
  "Cháy đầu in",
  "Chip lỗi",
  "Vỡ / hỏng nặng",
  "Đã sửa nhiều lần",
];

const hpModels = "61, 61XL, 62, 62XL, 63, 63XL, 67XL, 67, 680, 803, 804";
const canonModels = "310, 311, 340, 341, 341XL, 345, 346XL, 360, 361, 365, 366, 385XL, 386";

/* ================= MAIN ================= */

export default function LandingPage() {
  return (
    <div className="min-h-screen overflow-y-auto bg-gray-100 p-2 md:h-screen md:overflow-hidden md:p-3">

      <div className="mx-auto max-w-6xl md:h-full">

      <div className="flex flex-col rounded-[28px] overflow-hidden border-4 border-[#0b4ec1] bg-white shadow-[0_24px_60px_rgba(3,37,99,0.24)] md:h-full">

        {/* HEADER */}
        <div className="border-b border-[#d7e4ff] bg-white px-5 py-5 md:px-8 md:py-6">
          <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
            <div className="inline-block rounded-xl bg-[#0f58d6] px-5 py-2 text-sm font-bold tracking-wide text-white shadow-md md:text-base">
              THU MUA
            </div>

            <h1 className="mt-3 text-3xl font-black tracking-tight text-[#0c2f6c] md:text-[3.25rem] md:leading-none">
              HỘP MỰC CŨ
            </h1>

            <h2 className="text-2xl font-black tracking-tight text-[#0f58d6] md:text-[3.25rem] md:leading-none">
              CÒN REFILL ĐƯỢC
            </h2>

          
          </div>
        </div>

        {/* MAIN CONTENT */}
        <div className="grid flex-1 gap-4 bg-[#f4f8ff] p-3 md:grid-cols-2 md:gap-4 md:p-4 min-h-0">

          {/* LEFT */}
          <div className="flex min-h-0 flex-col">

            {/* CONDITION */}
            <div className="rounded-2xl border border-[#bed2ff] bg-white p-3 shadow-[0_16px_35px_rgba(15,88,214,0.08)]">

              <div className="grid grid-cols-2 gap-3">

                {/* ACCEPT */}
                <div>
                  <div className="mb-2 rounded-lg bg-[#14a44d] py-2 text-center text-sm font-bold text-white shadow-sm md:text-base">
                    CHỈ NHẬN
                  </div>

                  {accept.map((item) => (
                    <p key={item} className="mb-1.5 text-sm font-medium leading-5 text-[#173b74] md:text-[15px]">✔ {item}</p>
                  ))}
                </div>

                {/* REJECT */}
                <div>
                  <div className="mb-2 rounded-lg bg-[#ef3b3b] py-2 text-center text-sm font-bold text-white shadow-sm md:text-base">
                    KHÔNG NHẬN
                  </div>

                  {reject.map((item) => (
                    <p key={item} className="mb-1.5 text-sm font-medium leading-5 text-[#173b74] md:text-[15px]">✘ {item}</p>
                  ))}
                </div>

              </div>
            </div>

            {/* PRICE */}
            <div className="mt-3 rounded-2xl bg-[#0f58d6] p-3 text-white shadow-[0_20px_40px_rgba(15,88,214,0.28)]">

              <div className="flex flex-col items-center gap-1.5 border-b border-white/20 pb-2.5 text-center">
                <span className="text-sm font-bold tracking-wide md:text-base">GIÁ THU MUA</span>
                <span className="text-2xl font-black text-[#ffe15a] md:text-[2.1rem] md:leading-none">
                  Từ 10.000đ ～ tùy tình trạng 
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-center text-sm md:text-base">

                <div className="border-r border-white/20 pr-4">
                  <p className="font-bold text-white">HP</p>
                  <p className="mt-1 leading-6 text-white/95 md:text-[15px]">{hpModels}</p>
                </div>

                <div>
                  <p className="font-bold text-white">CANON</p>
                  <p className="mt-1 leading-6 text-white/95 md:text-[15px]">{canonModels}</p>
                </div>

              </div>

            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex min-h-0 flex-col items-center gap-4">
            <div className="flex min-h-0 w-full items-center justify-center overflow-hidden rounded-2xl border border-[#bed2ff] bg-white shadow-[0_16px_35px_rgba(15,88,214,0.08)]">
              <img
                src="/ink.png"
                alt="cartridge"
                className="h-full max-h-none w-full object-contain"
              />
            </div>
          </div>

        </div>

        {/* FOOTER */}
        <div className="grid gap-3 bg-[#0f58d6] px-4 py-3 text-white md:grid-cols-2 md:items-center md:gap-4 md:px-5">

          <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-center md:gap-0">
            <div className="flex items-center gap-3 md:pr-6">
              <span className="flex h-10 w-10 items-center justify-center text-white" aria-hidden="true">
                <svg viewBox="0 0 48 48" className="h-10 w-10 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 30h24l4-10h7l3 5v12h-5" />
                  <path d="M8 16h13" />
                  <path d="M4 22h12" />
                  <path d="M2 28h10" />
                  <circle cx="15" cy="36" r="4" />
                  <circle cx="36" cy="36" r="4" />
                </svg>
              </span>
              <div>
                <p className="text-base font-extrabold uppercase leading-none tracking-tight md:text-[1.05rem]">Nhận hàng tận nơi</p>
                <p className="mt-1 text-sm text-white/90 md:text-base">Số lượng lớn</p>
              </div>
            </div>

            <div className="hidden h-12 w-px bg-white/30 md:block" />

            <div className="flex items-center gap-3 md:px-6">
              <span className="flex h-10 w-10 items-center justify-center text-white" aria-hidden="true">
                <svg viewBox="0 0 48 48" className="h-10 w-10 fill-none stroke-current" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="7" y="11" width="34" height="24" rx="2" />
                  <path d="M13 17h8" />
                  <path d="M13 22h5" />
                  <circle cx="28" cy="24" r="7" />
                  <path d="M28 20v8" />
                  <path d="M25 24h6" />
                </svg>
              </span>
              <div>
                <p className="text-base font-extrabold uppercase leading-none tracking-tight md:text-[1.05rem]">Thanh toán ngay</p>
                <p className="mt-1 text-sm text-white/90 md:text-base">Tiền mặt / Chuyển khoản</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center">
            <a
              href="https://zalo.me/0349935406"
              target="_blank"
              rel="noreferrer"
              aria-label="Mo Zalo de gui hinh bao gia"
              className="group inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-2.5 text-[#0f58d6] shadow-[0_12px_30px_rgba(0,0,0,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(0,0,0,0.22)]"
            >
              <img
                src="/zalo.png"
                alt="Zalo"
                className="h-11 w-11 rounded-2xl object-contain"
              />
              <span className="text-left leading-tight">
                <span className="block text-base font-extrabold uppercase tracking-tight text-[#0f58d6] md:text-lg">Liên hệ ngay</span>
                <span className="block text-sm font-medium text-[#173b74] md:text-base">0349 935 406</span>
              </span>
            </a>
          </div>

        </div>

      </div>
      </div>
    </div>
  );
}