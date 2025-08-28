"use client";

import Link from "next/link";
import { Button } from "./ui/button";
import Image from "next/image";
import { useEffect, useRef } from "react";

function HeroSection() {

    const  imageRef = useRef()
    
    useEffect(() => {
        const imageElement = imageRef.current;
        const handleScroll=()=>{
            const scrollPosition = window.scrollY;
            const scrollThreshold = 100; // Adjust this value as needed

            if(scrollPosition > scrollThreshold) {
                imageElement.classList.add("scrolled");
            }else{
                imageElement.classList.remove("scrolled");
            }
        }
        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

  return (
    <div className="pt-30 px-4">
        <div className="container mx-auto text-center">
            <h1 className="text-5xl md:text-8xl lg:text-[105px]pb-6 gradient-title">Manage Your Finances efficiently<br/> with Intelligience</h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
                An AI-powered financial management platform that helps you track, analyze, and optimize your spending with real-time insights.
            </p>
            <div className="flex justify-center space-x-4">
                <Link href="/dashboard">
                    <Button size="lg" className="px-8">
                        Get Started
                    </Button>
                </Link>
                <Link href="https://www.google.com/search?gs_ssp=eJzj4tTP1TewzEouKzZg9GKvzC8tKU1KBQA_-AaN&q=youtube&rlz=1C1YTUH_enIN1093IN1093&oq=&gs_lcrp=EgZjaHJvbWUqCQgAEC4YJxjqAjIJCAAQLhgnGOoCMgkIARAjGCcY6gIyCQgCECMYJxjqAjIJCAMQIxgnGOoCMgkIBBAjGCcY6gIyCQgFECMYJxjqAjIJCAYQIxgnGOoCMgkIBxAjGCcY6gLSAQoxNjE1MWowajE1qAIIsAIB8QXimT0gXeJ4lg&sourceid=chrome&ie=UTF-8">
                    <Button size="lg" variant="outline" className="px-8">
                        Watch Demo
                    </Button>
                </Link>
            </div>
            <div className="hero-image-wrapper">
                <div ref={imageRef} className="hero-image">
                    <Image src="/HeroImage.jpg" alt="Zenith Hero Image" width={1152} height={696} className="rounded-lg shadow-2xl border mx-auto" priority/>
                </div>
            </div>
        </div>
    </div>
  )
}

export default HeroSection
