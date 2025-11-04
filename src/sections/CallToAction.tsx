"use client";

import { Button } from "@/components/Button";
import { SectionBorder } from "@/components/SectionBorder";
import { SectionContent } from "@/components/SectionContent";
import underlineImage from "@/assets/images/underline.svg?url";
import { Orbit } from "@/components/Orbit";
import { Planet } from "@/components/Planet";
import starsBG from "@/assets/images/stars.png";
import { useRef } from "react";
import { useMousePosition } from "./Hero";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export const CallToAction = () => {
  const { xProgress, yProgress } = useMousePosition();
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const backgroundPositionY = useTransform(
    scrollYProgress,
    [0, 1],
    [-300, 300]
  );

  const springX = useSpring(xProgress);
  const springY = useSpring(yProgress);

  const translateLargeX = useTransform(springX, [0, 1], ["-25%", "25%"]);
  const translateLargeY = useTransform(springY, [0, 1], ["-25%", "25%"]);
  const translateMediumX = useTransform(springX, [0, 1], ["-50%", "50%"]);
  const translateMediumY = useTransform(springY, [0, 1], ["-50%", "50%"]);
  const translateSmallX = useTransform(springX, [0, 1], ["-200%", "200%"]);
  const translateSmallY = useTransform(springY, [0, 1], ["-200%", "200%"]);

  return (
    <section id="callToAction" ref={sectionRef}>
      <div className="container">
        <SectionBorder borderTop>
          <SectionContent className="relative isolate">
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
              <div className="absolute inset-0 -z-10">
                <Orbit className="size-[200px] absolute-center" />
                <Orbit className="size-[350px] absolute-center" />
                <Orbit className="size-[500px] absolute-center" />
                <Orbit className="size-[650px] absolute-center" />
                <Orbit className="size-[800px] absolute-center" />
              </div>

              <div className="absolute-center -z-10">
                <motion.div
                  style={{
                    x: translateLargeX,
                    y: translateLargeY,
                  }}
                >
                  <Planet
                    size="lg"
                    color="violet"
                    className="-translate-x-[200px] translate-y-[200px] rotate-45"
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
                    className="translate-x-[200px] -translate-y-[200px] -rotate-135"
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
                    className="-translate-x-[500px] rotate-90"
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
                    className="translate-x-[500px] -translate-y-[100px] -rotate-135"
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
                    className="-translate-x-[400px] -translate-y-[250px] rotate-135"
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
                    className="translate-x-[400px] translate-y-[150px] -rotate-45"
                  />
                </motion.div>
              </div>

              <h2 className="text-gray-200 font-semibold text-3xl md:text-4xl lg:text-5xl lg:max-w-3xl md:max-w-lg max-w-sm mx-auto text-center leading-tight relative px-14">
                Join the AI Revoluton with{" "}
                <span className="relative isolate">
                  <span>Exponential</span>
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
              </h2>
              <p className="text-center text-xl mt-8 max-w-3xl mx-auto">
                Experience the transformative power of AI with Exponential.
                Boost your productivity and streamline your workflow with our
                innovate AI automation platform.
              </p>
              <div className="flex justify-center mt-10">
                <Button variant="secondary">Get Started</Button>
              </div>
            </motion.div>
          </SectionContent>
        </SectionBorder>
      </div>
    </section>
  );
};

export default CallToAction;
