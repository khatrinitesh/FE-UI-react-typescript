import { useRef } from "react";
import { useInViewport } from "react-in-viewport";

export default function ViewportSection() {

      const ref = useRef<HTMLDivElement>(null);

  const { inViewport, enterCount, leaveCount } = useInViewport(
    ref,
    { threshold: 0.5 },
    { disconnectOnLeave: false },
    {
      onEnterViewport: () => console.log("Element entered"),
      onLeaveViewport: () => console.log("Element left"),
    }
  );
  return (
      <div>
      <div style={{ height: "100vh" }}>
        <h1>Scroll Down</h1>
      </div>

      <div
        ref={ref}
        style={{
          height: "300px",
          background: inViewport ? "green" : "red",
          color: "white",
          padding: "30px",
          transition: "0.5s",
        }}
      >
        <h2>{inViewport ? "Visible" : "Not Visible"}</h2>

        <p>Enter Count: {enterCount}</p>
        <p>Leave Count: {leaveCount}</p>
      </div>

      <div style={{ height: "100vh" }} />
    </div>
  )
}
