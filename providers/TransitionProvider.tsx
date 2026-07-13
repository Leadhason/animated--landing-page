'use client'
import { useRef, useEffect} from "react";
import { TransitionRouter } from "next-transition-router";
import gsap from "gsap";
import CustomEase from "gsap/CustomEase";
import SplitText from "gsap/SplitText";

gsap.registerPlugin(CustomEase, SplitText);
CustomEase.create("hop", "0.9, 0, 0.1, 1")


const ROWS = 4;

export default function TransitionProvider({ children}) {
    const gridRef = useRef(null);
    const blocksRef = useRef([]);
    const headingRef = useRef(null);
    const wordsRef = useRef(null);
    const splitRef = useRef(null);

    useEffect(() => {
        if (!headingRef.current) return;

        splitRef.current = new SplitText(headingRef.current, {
            type: "words",
            wordsClass: "words",
            mask: "words",
        });

        wordsRef.current = splitRef.current.words;
        gsap.set(wordsRef.current, { y: "100%" });

        return () => splitRef.current?.revert();
    }, []);

    const animateIn = (onComplete) => {
        const t1 = gsap.timeline({ onComplete });

        t1.set(blocksRef.current, {
            transformOrigin: "left center",
            scaleX: 0,
        });

        t1.set(wordsRef.current, {y: "100%"});

        t1.to(blocksRef.current, {
            scaleX: 1,
            duration: 1,
            ease: "hop",
            stagger: 0.075,
        });

        t1.to(
            wordsRef.current, {
                y: "0%",
                duration: 1,
                ease: "power4.out",
                stagger: 0.1,
            },
            "-=0.6",
        );

        return t1;
    }

    const animateOut = (onComplete) => {
        const t1 = gsap.timeline({ onComplete });

        t1.set(blocksRef.current, {
            transformOrigin: "left center",
            scaleX: 1,
        });

        t1.to(wordsRef.current, {
            y:"100%",
            duration: 1,
            ease: "power4.out",
            stagger: 0.1,
        });

        t1.to(blocksRef.current, {
            scaleX: 0,
            duration: 1,
            ease: "hop",
            stagger: 0.075,
        },
        "-=1",
    );

        return t1;
    }

    return <TransitionRouter 
    auto
    leave={(next) => {
        const t1 = animateIn(next);
        return () => t1.kill();
    }}
    enter={(next) => {
        const t1 = animateOut(next);
        return () => t1.kill();
    }}
    >
        <div ref={gridRef} className="transition-grid">
            {Array.from({ length: ROWS }).map((_, i) => (
                <div 
                    key={i}
                    className="transition-block"
                    ref={(el) => (blocksRef.current[i] = el )}
                />
            ))}
        </div>

        <div className="transition-text">
            <h1 ref={headingRef}>GENESIS</h1>
        </div>
        {children}
        </TransitionRouter>;
};