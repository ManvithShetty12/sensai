"use client"

import { useRouter } from 'next/navigation'
import React, { useState } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import { format } from 'date-fns'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import QuizResult from './quiz_result'

const QuizList = ({ assessments }) => {
  const router = useRouter();
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  return (
    <div>
      <Card>
        <CardHeader className={"flex items-center justify-between"}>
          <div>
            <CardTitle className={"font-extrabold tracking-tighter text-transparent bg-clip-text pb-2 pr-2 bg-gradient-to-b from-gray-400 via-gray-200 to-gray-600 text-3xl md:text-4xl"} >Recent Quizzes</CardTitle>
            <CardDescription>Review your past quiz performance</CardDescription>
          </div>
          <Button onClick={() => router.push("/interview/mock")}>
            Start New Quiz
          </Button>
        </CardHeader>
        <CardContent >
          <div className={"space-y-3"}>
            {assessments.map((assessment, i) => (
              // what is the use of this (transition-colors)
              <Card className={"cursor-pointer hover:bg-muted/50 transition-colors"}
                key={assessment.id}
                onClick={() => setSelectedQuiz(assessment)

                }
              >
                <CardHeader>
                  <CardTitle>Quiz {i + 1}</CardTitle>
                  <CardDescription className={"flex  justify-between w-full items-center"}>
                    <div>Score:{assessment.quizScore.toFixed(1)}%</div>
                    {/* how to move this above */}
                    <div>
                      {format(
                        new Date(assessment.createdAt),
                        "MMMM dd,yyyy HH:mm"
                      )}
                    </div>
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className='text-sm text-muted-foreground'>
                    {assessment.improvementTip}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
      {/* dialog box */}
      <Dialog open={!!selectedQuiz} onOpenChange={()=>setSelectedQuiz(null)} >
        {/* this is used to remove the default and make it as important (!max-w-3xl) */}
        <DialogContent className={"  max-w-3xl! w-full max-h-[80vh] overflow-auto"}>
          <DialogHeader>
            <DialogTitle></DialogTitle>
          </DialogHeader>
          <QuizResult 
          result={selectedQuiz}
          onStartNew={()=>router.push("/interview/mock")}
          hideStartNew/>
        </DialogContent>
      </Dialog>
    </div>

  )
}

export default QuizList
