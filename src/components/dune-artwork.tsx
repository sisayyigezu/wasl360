export function DuneArtwork() {
  return (
    <svg
      aria-hidden="true"
      className="dune-artwork"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      viewBox="0 0 800 700"
    >
      <defs>
        <linearGradient id="dune-sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#efe3ce" />
          <stop offset="0.68" stopColor="#d7bd96" />
          <stop offset="1" stopColor="#b68e5c" />
        </linearGradient>
        <linearGradient id="dune-light" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#fff8ea" stopOpacity="0.82" />
          <stop offset="1" stopColor="#e5c89a" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <rect fill="url(#dune-sky)" height="700" width="800" />
      <circle cx="616" cy="142" fill="#f8f5ef" opacity="0.74" r="72" />
      <path
        d="M0 422c117-77 219-92 325-48 116 48 202 47 318-24 65-40 117-57 157-52v402H0V422Z"
        fill="#c5a16b"
      />
      <path
        d="M0 474c98-59 180-72 274-45 113 33 198 21 310-58 85-60 150-75 216-69v398H0V474Z"
        fill="url(#dune-light)"
      />
      <path
        d="M0 574c84-45 175-43 271 2 83 39 167 35 262-22 93-56 182-70 267-39v185H0V574Z"
        fill="#783f3b"
        opacity="0.72"
      />
      <path
        d="M0 620c111-37 211-23 303 27 91 50 181 45 281-14 84-50 157-65 216-42v109H0V620Z"
        fill="#263d32"
        opacity="0.9"
      />
      <path
        d="M133 541c-7-46-4-88 10-128m-9 67c-21-22-41-32-63-29m65-11c16-26 34-40 55-42m-62 22c-14-24-29-36-47-39"
        stroke="#263d32"
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M94 544c27-7 51-8 76-2"
        stroke="#263d32"
        strokeLinecap="round"
        strokeWidth="7"
      />
      <path
        d="M571 530c52-25 95-28 145-10M515 570c83-26 167-23 239 9"
        stroke="#f8f5ef"
        strokeLinecap="round"
        strokeOpacity="0.35"
        strokeWidth="2"
      />
    </svg>
  );
}
