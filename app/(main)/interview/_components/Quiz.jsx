"use client"

import { generateQuiz, saveQuizResult } from '@/actions/interview';
import useFetch from '@/hooks/user-fetch';
import React, { useEffect, useState } from 'react'
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button';
import { BarLoader } from 'react-spinners';
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';
import QuizResult from './quiz_result';


const Quiz = () => {
    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [answers, setAnswers] = useState([]);
    const [showExplanation, setShowExplanation] = useState(false);

    const {
        loading: generatingQuiz,
        fn: generateQuizFn,
        data: quizData,
    } = useFetch(generateQuiz)

    const {
        loading: savingResult,
        fn: saveQuizResultFn,
        data: resultData,
        setData: setResultData,
    } = useFetch(saveQuizResult)

    console.log(resultData)

    const handleAnswer = (answer) => {
        const newAnswers = [...answers]
        newAnswers[currentQuestion] = answer;
        setAnswers(newAnswers);
    }

    const handleNext = () => {
        if (currentQuestion < quizData.length - 1) {
            setCurrentQuestion(currentQuestion + 1)
            setShowExplanation(false)
        } else {
            finishQuiz()
        }
    }
    // means all the answer store in a array
    const calculateScore = () => {
        let correct = 0;
        answers.forEach((answer, index) => {
            if (answer === quizData[index].correctAnswer) {
                correct++;
            }
        });
        return (correct / quizData.length) * 100;
    }

    const finishQuiz = async () => {
        const score = calculateScore();

        try {
            await saveQuizResultFn(quizData, answers, score)
            // what is this toast and from where it comes
            toast.success("Quiz Completed")
        } catch (error) {
            toast.error(error.message || "Failed to svae quiz result")
        }
    }
    // what is the of this use effect
    useEffect(() => {
        if (quizData) {
            setAnswers(new Array(quizData.length).fill(null))
        }
    }, [quizData])

    if (generatingQuiz) {
        return <BarLoader className='mt-4 ' width={"100%"} color='grey' />
    }
    //this is used for to reset the quiz for the another session
    //in this what is the use of this generateQuizFn function what happens by adding this here
const startNewQuiz=()=>{
    setCurrentQuestion(0);
    setAnswers([]);
    setShowExplanation(false)
    generateQuizFn();
    setResultData(null)
}

// quiz_result
    if (resultData) {
        return (
            <div className='mx-2'>
                <QuizResult result={resultData} onStartNew={startNewQuiz} />
            </div>
        )
    }

    if (!quizData) {
        return (
            <Card className={"mt-2"}>
                <CardHeader>
                    <CardTitle>Ready to test your knownledge?</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className='text-muted-foreground'>This quiz has 10 questions related to your industry and your skills. Take your time and select the best answer for each question.</p>
                </CardContent>
                <CardFooter>
                    <Button className={"w-full"} onClick={generateQuizFn}>Start Quiz</Button>
                </CardFooter>
            </Card>
        )
    }

    const question = quizData[currentQuestion];
    return (
        <div>
            <Card className={"mt-2"}>
                <CardHeader>
                    <CardTitle>Question {currentQuestion + 1} of {quizData.length}</CardTitle>
                </CardHeader>
                <CardContent className={"space-y-2"}>
                    <p className='text-lg font-medium'>{question.question}</p>

                    <RadioGroup
                        // in this onValueChange buildin attribute
                        onValueChange={handleAnswer}
                        // what is the use of this value attribute
                        value={answers[currentQuestion]} >
                        {question.options.map((option, index) => {
                            return (<div className="flex items-center gap-3" key={index}>
                                <RadioGroupItem value={option} id={`option-${index}`} />
                                {/* what is the use of this htmlFor attribute */}
                                <Label htmlFor={`option-${index}`}>{option}</Label>
                            </div>)
                        })}
                    </RadioGroup>

                    {showExplanation && <div className='mt-4 p-4 bg-muted rounded-lg'>
                        <p className='font-medium'>Explanation:</p>
                        <p className='text-muted-foreground'>{question.explanation}</p>
                    </div>}
                </CardContent>
                <CardFooter>

                    {!showExplanation && (
                        <Button
                            onClick={() => setShowExplanation(true)}
                            variant='outline'
                            disabled={!answers[currentQuestion]}>
                            Show Explanation
                        </Button>
                    )}

                    <Button
                        onClick={handleNext}
                        className={"ml-auto"}
                        disabled={!answers[currentQuestion] || savingResult}>
                        {savingResult && (<Loader2 className='mr-2 h-4 w-4 animate-spin' />)}
                        {currentQuestion < quizData.length - 1 ? "Next Question" : "Finish Quiz"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}

export default Quiz
