import type { SectionId } from "@/lib/content";

export function SectionIcon({ name }: { name: SectionId }) {
  const commonProps = {
    "aria-hidden": true,
    className: "h-6 w-6",
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.7,
    viewBox: "0 0 24 24",
  };

  if (name === "shop-explore") {
    return (
      <svg {...commonProps}>
        <path d="M4.5 9.5h15l-1.1 10H5.6l-1.1-10Z" />
        <path d="M8 9.5V7a4 4 0 0 1 8 0v2.5M9 13.5h6" />
      </svg>
    );
  }

  if (name === "learn-share") {
    return (
      <svg {...commonProps}>
        <path d="M4.5 5.5a2 2 0 0 1 2-2h11v15h-11a2 2 0 0 0-2 2v-15Z" />
        <path d="M17.5 18.5h-11a2 2 0 0 0-2 2M8.5 7.5h5M8.5 11h6" />
      </svg>
    );
  }

  if (name === "culture-community") {
    return (
      <svg {...commonProps}>
        <path d="M12 20.5s-7-4.2-7-10.1A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 16.3 12 20.5 12 20.5Z" />
        <path d="M8.5 12.2c.9-1.2 2.1-1.8 3.5-1.8s2.6.6 3.5 1.8" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="m5 17 5.3-5.3 3.3 3.3L19 9.6" />
      <path d="M14.8 9.6H19v4.2M5 20h14" />
    </svg>
  );
}

export function ArrowIcon({ direction = "up" }: { direction?: "up" | "right" }) {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {direction === "right" ? (
        <>
          <path d="M5 12h13M13 6l6 6-6 6" />
        </>
      ) : (
        <>
          <path d="M7 17 17 7M9 7h8v8" />
        </>
      )}
    </svg>
  );
}
