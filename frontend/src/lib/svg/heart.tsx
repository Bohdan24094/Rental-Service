export default function HeartIcon({
  primary_fill,
  secondary_fill,
}: {
  primary_fill?: string | undefined;
  secondary_fill?: string | undefined;
}) {
  return (
    <svg
      width="26"
      height="23"
      viewBox="0 0 26 23"
      fill={primary_fill}
      className="mt-0.5"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M6.76 0C3.03567 0 0 3.06222 0 6.82998C0 16.4822 9.23351 21.8163 12.4659 22.9311C12.5939 22.9811 12.7974 23.0022 13 22.9998C13.2026 23.0022 13.4061 22.9811 13.5341 22.9311C16.7665 21.8163 26 16.4822 26 6.82998C26 3.06222 22.9643 0 19.24 0C17.1319 0 15.1081 1.0161 13.8432 2.72359C13.4497 3.25982 12.5503 3.25982 12.1568 2.72359C10.8919 1.0161 8.8681 0 6.76 0Z"
        fill={primary_fill} // "#A3B2C4"
      />
    </svg>
  );
}
