import { industries } from '@/data/industries';
import OnBoardingForm from './_component/onboarding';
import React from 'react'
import { redirect } from 'next/navigation';
import { getUserOnboardingStatus } from '@/actions/user';

const OnBoardingPage = async() => {
  const {onOnboarded}=await getUserOnboardingStatus();
  if(onOnboarded){
    redirect("/dashboard");
  }
  return (
   <main>
    <OnBoardingForm industries={industries}/>
    Jai tony
   </main>
  )
}

export default OnBoardingPage;
