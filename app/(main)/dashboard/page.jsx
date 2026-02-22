import React from 'react'
import { redirect } from 'next/navigation';
import { getUserOnboardingStatus } from '@/actions/user';
import { getIndustryInsights } from '@/actions/dashboard';
import DashboardView from './_component/dashboard-view';

const industryInsightsPage = async() => {
     const {onOnboarded}=await getUserOnboardingStatus();
     console.log(onOnboarded)
     const insights= await getIndustryInsights();
     console.log(insights)
    //  again redirecting to the onboarding page
      // if(!onOnboarded){
      //   redirect("/onboarding");
      // }
  return (
    <div className='container mx-auto'>
     <DashboardView insights={insights}/>
    </div>
  )
}

export default industryInsightsPage
