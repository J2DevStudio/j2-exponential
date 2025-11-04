"use client";

import robotImg from "@/assets/images/robot.jpg";
import underlineImage from "@/assets/images/underline.svg?url";
import Loader from "@/assets/images/loader-animated.svg";
import Image from "next/image";
import { Button } from "@/components/Button";
import { Orbit } from "@/components/Orbit";
import { Planet } from "@/components/Planet";
import { SectionBorder } from "@/components/SectionBorder";
import starsBG from "@/assets/images/stars.png";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
//import { useMotionValueEvent } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { SectionContent } from "@/components/SectionContent";

export const useMousePosition = () => {
  const [innerWidth, setInnerWidth] = useState(1);
  const [innerHeight, setInnerHeight] = useState(1);
  const clientX = useMotionValue(0);
  const clientY = useMotionValue(0);
  const xProgress = useTransform(clientX, [0, innerWidth], [0, 1]);
  const yProgress = useTransform(clientY, [0, innerHeight], [0, 1]);

  // useMotionValueEvent(clientX, "change", (latest) => {
  //   console.log("clientX", latest);
  // });

  useEffect(() => {
    setInnerWidth(window.innerWidth);
    setInnerHeight(window.innerHeight);

    window.addEventListener("resize", () => {
      setInnerWidth(window.innerWidth);
      setInnerHeight(window.innerHeight);
    });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      clientX.set(e.clientX);
      clientY.set(e.clientY);
    });
  });

  return { xProgress, yProgress };
};

export const Hero = () => {
  const { xProgress, yProgress } = useMousePosition();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  //* value of scrollYProgress changes from 0 to 1 as you scroll from top to bottom of section *//
  // useMotionValueEvent(scrollYProgress, "change", (value) => {
  //   console.log("scrollYProgress", value);
  // });
  //* using it to translate it to a much bigger range of values: from -300 to 300 *//

  const backgroundPositionY = useTransform(
    scrollYProgress,
    [0, 1],
    [-300, 300]
  );

  const transformedY = useTransform(scrollYProgress, [0, 1], [-200, 200]);

  const springX = useSpring(xProgress);
  const springY = useSpring(yProgress);

  const translateLargeX = useTransform(springX, [0, 1], ["-25%", "25%"]);
  const translateLargeY = useTransform(springY, [0, 1], ["-25%", "25%"]);
  const translateMediumX = useTransform(springX, [0, 1], ["-50%", "50%"]);
  const translateMediumY = useTransform(springY, [0, 1], ["-50%", "50%"]);
  const translateSmallX = useTransform(springX, [0, 1], ["-200%", "200%"]);
  const translateSmallY = useTransform(springY, [0, 1], ["-200%", "200%"]);

  return (
    <section id="hero" ref={sectionRef}>
      <div className="container">
        <SectionBorder>
          <SectionContent className="relative isolate [mask-image:linear-gradient(to_bottom,transparent,black_10%,black_90%,transparent)]">
            <motion.div
              ref={sectionRef}
              className="z-10"
              style={{
                backgroundImage: `url(${starsBG.src})`,
                backgroundPositionY,
              }}
              animate={{
                backgroundPositionX: starsBG.width,
              }}
              transition={{
                repeat: Infinity,
                duration: 300,
                ease: "linear",
              }}
            >
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_farthest-corner,var(--color-fuchsia-900)_50%,var(--color-indigo-900)_75%,transparent)] [mask-image:radial-gradient(circle_farthest-side,black,transparent)]"></div>
              <div className="absolute inset-0 -z-10"></div>
              <div className="absolute-center">
                <Orbit className="size-[350px]" />
              </div>
              <div className="absolute-center">
                <Orbit className="size-[600px]" />
              </div>
              <div className="absolute-center">
                <Orbit className="size-[850px]" />
              </div>
              <div className="absolute-center">
                <Orbit className="size-[1100px]" />
              </div>
              <div className="absolute-center">
                <Orbit className="size-[1350px]" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-gray-100 text-center leading-tight">
                Unlock the future of Agentive AI with{" "}
                <span className="relative">
                  <span className="">Exponential</span>
                  <span
                    className="absolute w-full left-0 top-full -translate-y-1/2 h-4 bg-[linear-gradient(to_right,var(--color-amber-300),var(--color-teal-300),var(--color-violet-400),var(--color-indigo-900))]"
                    style={{
                      maskImage: `url(${underlineImage.src})`,
                      maskSize: "contain",
                      maskPosition: "center",
                      maskRepeat: "no-repeat",
                    }}
                  ></span>
                </span>
              </h1>
              <p className="text-center text-lg md:text-xl mt-10 lg:max-w-3xl md:max-w-xl max-w-sm mx-auto">
                Harness the power of Artificial Intelligence. Elevate your
                productivity and streamline your workflow with our new
                cutting-edge AI automation platform.
              </p>
              <div className="flex justify-center isolate z-20">
                <Button variant="secondary" className="mt-10">
                  Start Chatting
                </Button>
              </div>
              <div className="relative isolate max-w-5xl mx-auto">
                <div className="absolute left-1/2 top-0">
                  <motion.div
                    style={{
                      x: translateLargeX,
                      y: translateLargeY,
                    }}
                  >
                    <Planet
                      size="lg"
                      color="violet"
                      className="-translate-x-[316px] -translate-y-[76px] rotate-135"
                    />
                  </motion.div>
                  <motion.div
                    style={{
                      x: translateLargeX,
                      y: translateLargeY,
                    }}
                  >
                    <Planet
                      size="lg"
                      color="violet"
                      className="translate-x-[334px] -translate-y-[188px] -rotate-135"
                    />
                  </motion.div>
                  <motion.div
                    style={{
                      x: translateSmallX,
                      y: translateSmallY,
                    }}
                  >
                    <Planet
                      size="sm"
                      color="fuchsia"
                      className="-translate-x-[508px] -translate-y-[372px] rotate-135"
                    />
                  </motion.div>
                  <motion.div
                    style={{
                      x: translateMediumX,
                      y: translateMediumY,
                    }}
                  >
                    <Planet
                      size="md"
                      color="teal"
                      className="translate-x-[488px] -translate-y-[342px] -rotate-135"
                    />
                  </motion.div>
                </div>
                <div className="absolute left-0 z-10 top-[30%] -translate-x-10 hidden lg:block">
                  <motion.div
                    className="bg-gray-800/70 backdrop-blur-md border border-gray-700 rounded-xl p-4 w-72"
                    style={{ y: transformedY }}
                  >
                    <div>
                      Can you generate an incredible frontend dev video
                      tutorial?
                    </div>
                    <div className="text-right text-gray-400/75 text-sm font-semibold">
                      1m ago
                    </div>
                  </motion.div>
                </div>
                <div className="absolute right-0 z-10 top-[50%] translate-x-10 hidden lg:block">
                  <motion.div
                    className="bg-gray-800/70 backdrop-blur-md border border-gray-700 rounded-xl p-4 w-72"
                    style={{ y: transformedY }}
                  >
                    <div className="">
                      <strong>Exponential: &nbsp;</strong> I created one based
                      on highly-ranked videos found across YouTube.
                    </div>
                    <div className="text-right text-gray-400/75 text-sm font-semibold">
                      Just now
                    </div>
                  </motion.div>
                </div>
                {/* <div className="relative">  need this extra DIV because of the overflow-hidden containing the robot image and the planets bound to the top of the image - the folating elemetns are just outside it ^^^*/}
                <div className="relative flex mt-20 rounded-2xl border-2 overflow-hidden border-gradient">
                  <Image src={robotImg} alt="Robot Image" />
                  <div className="absolute bottom-2 md:bottom-4 lg:bottom-10 left-1/2 -translate-x-1/2 w-full max-w-xs px-4">
                    <div className="bg-gray-950/80 flex items-center gap-4 px-4 py-2 rounded-2xl w-[320]">
                      <Loader className="text-violet-400" />
                      <div className="font-semibold text-xl text-gray-100">
                        AI is generating
                        <span className="animate-cursor-blink"> | </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </SectionContent>
        </SectionBorder>
      </div>
    </section>
  );
};

export default Hero;
