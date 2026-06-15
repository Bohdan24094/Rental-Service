export default function ChatIcon({
  primary_fill,
  secondary_fill,
}: {
  primary_fill?: string | undefined;
  secondary_fill?: string | undefined;
}) {
  return (
    <svg
      width="26"
      height="27"
      viewBox="0 0 26 27"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M26 13C26 20.1797 20.1797 26 13 26C11.5612 26 10.177 25.7663 8.88333 25.3347C6.62202 24.5803 4.63718 23.2215 3.12054 21.45C1.17507 19.1776 0 16.226 0 13C0 5.8203 5.8203 0 13 0C20.1797 0 26 5.8203 26 13Z"
        fill={primary_fill} //"#A3B2C4"
      />
      <path
        d="M3.12054 21.45L1.75847 24.637C1.45718 25.3419 2.02858 26.1098 2.79036 26.0236L8.88333 25.3347C6.62202 24.5803 4.63718 23.2215 3.12054 21.45Z"
        fill={primary_fill} //"#A3B2C4"
      />
      <rect
        x="7.36682"
        y="10.4"
        width="6.06667"
        height="1.73333"
        rx="0.866667"
        fill={secondary_fill} //"#54697D"
      />
      <rect
        x="7.36682"
        y="13.8667"
        width="11.2667"
        height="2.16667"
        rx="1.08333"
        fill={secondary_fill} //"#54697D"
      />
    </svg>
  );
}
