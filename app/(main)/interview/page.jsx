import { getAssessments } from '@/actions/interview'
import React from 'react'
import StatsCard from './_components/stats_card';
import PerformanceChart from './_components/performance_card';
import QuizList  from './_components/quizList';

const InterviewPage = async () => {
  const assessments = await getAssessments();
  return (
    <div>
      <div>
        <h1 className='text-6xl font-bold font-extrabold tracking-tighter text-transparent bg-clip-text pb-2 pr-2 bg-gradient-to-b from-gray-400 via-gray-200 to-gray-600 mb-4'>Interview Preparation</h1>

        <div className='space-y-4'>
          <StatsCard assessments={assessments} />
          <PerformanceChart assessments={assessments} />
          <QuizList assessments={assessments} />
        </div>
      </div>
    </div>
  )
}

export default InterviewPage
