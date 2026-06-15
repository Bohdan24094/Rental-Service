export default function HomeIcon({
  primary_fill,
  secondary_fill,
}: {
  primary_fill?: string | undefined;
  secondary_fill?: string | undefined;
}) {
  return (
    <svg
      version="1.0"
      xmlns="http://www.w3.org/2000/svg"
      width="266.667"
      height="266.667"
      viewBox="0 0 200 200"
      fill={primary_fill}
    >
      <path
        fill={primary_fill}
        d="M74.8 71.1C61.4 82.8 49.9 93 49.3 93.8c-3.1 3.8.2 10.2 5 10.2 5.1 0 5.6 1.8 5.9 24.4.4 26.1-.5 24.8 16.7 24.4l11.6-.3.3-17c.2-12 .6-17.1 1.5-17.7.6-.4 5.9-.8 11.7-.8s11.1.4 11.7.8c.9.6 1.3 5.7 1.5 17.7l.3 17 10.9.3c16.5.4 15.6 1.7 15.6-22.8 0-21.3.6-24.7 4.7-25.5 1.3-.3 3.4-.7 4.8-1 3.2-.7 5.2-4.7 3.9-7.9-.5-1.3-12.1-12.1-25.8-24C109.7 54.3 104.1 50 101.9 50c-2.3 0-7.8 4.2-27.1 21.1"
      />
    </svg>
  );
}
