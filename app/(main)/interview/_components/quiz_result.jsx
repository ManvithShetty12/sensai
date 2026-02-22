    import { CheckCircle2, Trophy, XCircle } from 'lucide-react';
    import React from 'react'
    import { CardContent, CardFooter } from '@/components/ui/card';
    import { Progress } from '@/components/ui/progress';
    import { Button } from '@/components/ui/button';

    const QuizResult = ({ result, hideStartNew = false, onStartNew }) => {
        if (!result) return null;
        return (
            <div className='mx-auto'>
                <h1 className='flex items-center gap-2 text-3xl font-extrabold tracking-tighter text-transparent bg-clip-text pb-2 pr-2 bg-gradient-to-b from-gray-400 via-gray-200 to-gray-600'>
                    <Trophy className='h-6 w-6 text-yellow-500' />
                    Quiz Results
                </h1>

                <CardContent className={"space-y-2"}>
                    {/* quiz overview */}
                    <div>
                        <h3 className='text-2xl font-bold'>{result.quizScore.toFixed(1)}%</h3>
                        <Progress value={result.quizScore} className={"w-full"} />
                    </div>
                    {/* improvement Tips */}
                    {result.improvementTip && (
                        <div className='bg-muted p-4 rounded-lg'>
                            <p className='font-medium'>Improvement Tip:</p>
                            <p className='text-muted-foreground'>{result.improvementTip}</p>
                        </div>
                    )}

                    <div className='space-y-4'>
                        <h3 className='font-medium'>Question Review</h3>
                        {/* how do this all questions get the bordary */}
                        {result.questions.map((q,index) => (
                            <div className='border rounded-lg p-4 space-y-2' key={index}>
                                <div className='flex items-start justify-between gap-2 '>
                                    <p className='font-medium'>{q.question}</p>
                                    {q.isCorrect ? (
                                        // what is the use of this
                                        <CheckCircle2 className='h-5 w-5 text-green-500 flex-shrink-0' />
                                    ) : (
                                        <XCircle className='h-5 w-5 text-red-500 flex-shrink-0' />
                                    )}
                                </div>

                                <div className='text-sm text-muted-foreground'>
                                    <p>Your Answer:{q.userAnswer}</p>
                                    {!q.isCorrect && (<p>Correct Answer:{q.answer} </p>)}

                                </div>

                                <div className='text-sm text-muted-foreground'>
                                    <p className='font-medium'>Explanation:</p>
                                    <p>{q.explanation}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                </CardContent>
                {/* what is th e use of this hideStartNew */}
                {!hideStartNew && (
                    <CardFooter className={"mt-4"}>
                        <Button className={"w-full"} onClick={onStartNew}>
                            Start New Quiz
                        </Button>
                    </CardFooter>
                )}
                <CardContent>{JSON.stringify(result)}
            </CardContent>
            </div>
            
        )
    }

    export default QuizResult
