
import Marquee from 'react-fast-marquee';

export default function ReactFastMarqueeSection() {
    console.log("Marquee:", Marquee);
  return (
    <>
    <Marquee speed={50} gradient={false} pauseOnHover>
      <h2>Welcome to our website — Explore our services!</h2>
    </Marquee></>
  )
}
