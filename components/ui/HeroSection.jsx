"use client"
import React, { useEffect, useRef } from 'react'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import Image from 'next/image'


const HeroSection = () => {
    const imageRef = useRef(null);

    useEffect(() => {
        const imageElement = imageRef.current;
        // if(imageElement)
        //     return


        const handleScroll = () => {
            const scrollPosition = window.scrollY;
            const scrollThreshold = 100;

            if (scrollPosition > scrollThreshold) {
                imageElement.classList.add("scrolled");
            } else {
                imageElement.classList.remove("scrolled");
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        // important what is this md
        <section className='w-full pt-36 md:pt-48 pb-10'>
            {/* what is the differance between space y-6 and mb-6 */}
            <div className='space-y-6 text-center'>
                <div className='space-y-6 mx-auto'>
                    <h1 className='bg-gradient-to-b from-gray-400 via-gray-200 to-gray-600 font-extrabold tracking-tighter text-transparent bg-clip-text pb-2 pr-2 text-5xl md:text-6xl lg:text-7xl xl:text-8xl'>
                        Your AI Career Coach for
                        <br />
                        Professional Sucess
                    </h1>
                    <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl"
                    >Advance your career with personalized guidance, interview prep, and AI-powered tools for job success.</p>
                </div>
                <div className='flex justify-center space-x-4'>
                    <Link href='/dashboard'>
                        <Button size='lg' className='px-8'>Get Started</Button></Link>
                    <Link href='/dashboard'>
                        {/* what is this variant */}
                        <Button size='lg' className='px-8' variant='outline'>Get Started</Button></Link>
                </div>
                <div className='hero-image-wrapper mt-5 md:mt-0'>
                    {/* ref={imageRef} */}
                    <div ref={imageRef} className='hero-image'>
                        <Image src={"/banner2.jpeg"} width={1280} height={720} alt='dashboard Image ' className='rounded-lg shadow-2xl border mx-auto' priority>

                        </Image>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default HeroSection
