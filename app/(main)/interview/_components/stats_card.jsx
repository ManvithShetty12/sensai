import React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Brain, Trophy } from 'lucide-react';

const StatsCard = ({ assessments }) => {

  const getAverageScore = () => {
    if (!assessments?.length) return 0;
    // the 0 is initial point of sum and the sum is the accumalator for the updating data
    const total = assessments.reduce(
      (sum, assessment) => sum + assessment.quizScore, 0
    );
    return (total / assessments.length).toFixed(1);
  }
  const getLatestAssessment = () => {
    if (!assessments?.length) return null;
    // how this will get the latest quizlist
    return assessments[0];
  }

  const getTotalQuestion = () => {
    if (!assessments?.length) return 0;
    return assessments.reduce((sum, assessment) => sum + assessment.questions.length, 0)

  }
  return (
    <div className='grid gap-4 md:grid-cols-3'>
      <Card>
        <CardHeader className='flex items-center justify-between space-y-0 pb-2'>
          <CardTitle className={"text-sm font-medium"}>Average Score</CardTitle>
          <Trophy className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{getAverageScore()}%</div>
          {/* what is the use of this text-muted-foreground */}
          <p className='text-xs text-muted-foreground'>Across all assessment</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className='flex items-center justify-between space-y-0 pb-2'>
          <CardTitle className={"text-sm font-medium"}>Qustions Practiced</CardTitle>
          <Brain className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{getTotalQuestion()}</div>
          {/* what is the use of this text-muted-foreground */}
          <p className='text-xs text-muted-foreground'>Total questions</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className='flex items-center justify-between space-y-0 pb-2'>
          <CardTitle className={"text-sm font-medium"}>Latest Score</CardTitle>
          <Trophy className='h-4 w-4 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-2xl font-bold'>{getLatestAssessment()?.quizScore.toFixed(1) || 0}%</div>
          {/* what is the use of this text-muted-foreground */}
          <p className='text-xs text-muted-foreground'>Most recent quiz</p>
        </CardContent>
      </Card>
    </div>
  )
}

export default StatsCard
