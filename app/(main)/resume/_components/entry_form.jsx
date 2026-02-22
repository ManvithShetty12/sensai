"use client"
import { zodResolver } from '@hookform/resolvers/zod'
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { entrySchema } from '@/app/lib/schema'
import { Button } from '@/components/ui/button'
import { Loader2, PlusCircle, Sparkle } from 'lucide-react'
import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { err } from 'inngest/types'
import useFetch from '@/hooks/user-fetch'
import { improveWithAi } from '@/actions/resume'
import { toast } from 'sonner'
import { format, parse } from 'date-fns'
import { X } from 'lucide-react'

// explain with an example
const formalDisplayDate = (dateString) => {
    if (!dateString) return "";
    const date = parse(dateString, "yyyy-MM", new Date());
    return format(date, "MMM yyyy")
}

const EntryForm = ({ type, entries, onChange }) => {
    const [isAdding, setIsAdding] = useState(false);

    const {
        register,
        handleSubmit: handleValidation,
        formState: { errors },
        reset,
        watch,
        setValue,
    } = useForm({
        resolver: zodResolver(entrySchema),
        defaultValues: {
            title: "",
            organization: "",
            startDate: "",
            endDate: "",
            description: "",
            current: false,
        }
    })

    const current = watch("current");

    const {
        loading: isImproving,
        fn: improveWithAiFn,
        data: improvedContent,
        error: improveError
    } = useFetch(improveWithAi);
    // how this works
    const handleAdd = handleValidation((data) => {
        console.log(data)
        const formattedEntry = {
            ...data,
            startDate: formalDisplayDate(data.startDate),
            endDate: data.current ? "" : formalDisplayDate(data.endDate)
        }
        onChange([...entries, formattedEntry]);
        reset();
        setIsAdding(false);
    }
    )

    // how this works
    const handleDelete = (index) => {
        const newEntries = entries.filter((_, i) => i !== index);
        onChange(newEntries);
    };

    const handleImprovedDescription = async () => {
        const description = watch("description");
        if (!description) {
            toast.error("please enter the description first")
            return;
        }
        await improveWithAiFn({
            // why they are passing this value and where they from
            current: description,
            type: type.toLowerCase(),//experience or education or project
        })
    }

    useEffect(() => {
        if (improvedContent && !isImproving) {
            setValue("description", improvedContent)
            toast.success("Description improved successfully!")
        }
        if (improveError) {
            toast.error(improveError.message || "Failed to improve description")
        }
    }, [improvedContent, improveError, isImproving])
    return (
        <div className='space-y-4'>
            <div className='space-y-4'>
                {entries.map((item, index) => (
                    <Card key={index}>
                        <CardHeader className={"flex flex-row items-center justify-between space-y-0 pb-2"}>
                            <CardTitle className={"text-sm font-medium"}>{item.title} @ {item.organization}</CardTitle>
                            <Button variant='outline'
                                size='icon'
                                type="button"
                                onClick={() => handleDelete(index)}>
                                <X className="h-4 w-4" />
                            </Button>
                        </CardHeader>
                        <CardContent>
                            <p className='text-sm text-muted-foreground'>
                                {item.current ? `${item.startDate}-Present` : `${item.startDate}-${item.endDate}`}
                            </p>
                            {/* how this works(whitespace-pre-wrap) */}
                            <p className='mt-2 text-sm whitespace-pre-wrap'>{item.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
            {isAdding && (
                <Card>
                    <CardHeader>
                        <CardTitle>Add {type}</CardTitle>
                    </CardHeader>
                    <CardContent className={"space-y-4"}>
                        <div className='grid grid-cols-2 gap-4'>
                            <div className='space-y-2'>
                                <Input
                                    placeholder="Title/Position"
                                    {...register("title")}
                                    error={errors.title}
                                />

                                {errors.title && (
                                    <p className='text-sm text-red-500'>{errors.title?.message}</p>
                                )}

                            </div>

                            <div className='space-y-2'>
                                <Input
                                    placeholder="Organization/Company"
                                    {...register("organization")}
                                    error={errors.organization}
                                />

                                {errors.organization && (
                                    <p className='text-sm text-red-500'>{errors.organization?.message}</p>
                                )}

                            </div>
                        </div>

                        <div className='grid grid-cols-2 gap-4'>
                            <div className='space-y-2'>
                                <Input
                                    type={"month"}
                                    {...register("startDate")}
                                    error={errors.startDate}
                                />

                                {errors.startDate && (
                                    <p className='text-sm text-red-500'>{errors.startDate?.message}</p>
                                )}

                            </div>

                            <div className='space-y-2'>
                                <Input
                                    type={"month"}
                                    {...register("endDate")}
                                    error={errors.endDate}
                                    //important
                                    disabled={current}
                                />

                                {errors.endDate && (
                                    <p className='text-sm text-red-500'>{errors.endDate?.message}</p>
                                )}

                            </div>
                        </div>
                        <div className='flex items-center space-x-2'>
                            <input type="checkbox"
                                id='current'
                                {...register("current")}
                                onChange={(e) => {
                                    // why do we use this setValue method here
                                    setValue("current", e.target.checked);
                                    if (e.target.checked)
                                        setValue("endDate", "")
                                }}
                            />
                            <label htmlFor="current">Current {type}</label>
                        </div>

                        <div className='space-y-2'>
                            <Textarea
                                placeholder={`Description of your ${type.toLowerCase()}`}
                                className={"h-32"}
                                {...register("description")}
                                error={errors.description}
                            />

                            {errors.description && (
                                <p className='text-sm text-red-500'>{errors.description.message}</p>
                            )}
                        </div>

                        <Button type="button"
                            variant='ghost'
                            size='sm'
                            onClick={handleImprovedDescription}
                            disabled={isImproving || !watch("description")}>
                            {isImproving ? (
                                <>
                                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                                    Improving...
                                </>
                            ) : (
                                <>
                                    <Sparkle className='h-4 w-4 mr-2' />
                                    Improve with Ai
                                </>
                            )}
                        </Button>
                    </CardContent>
                    <CardFooter className={"flex justify-end space-x-2 "}>
                        <Button
                            type="button"
                            variant='outline'
                            onClick={() => {
                                // where does this reset function comes from
                                reset();
                                setIsAdding(false);
                            }}>
                            Cancel
                        </Button>
                        <Button type="button" onClick={handleAdd}>
                            <PlusCircle className='h-4 w-4 mr-2' />
                            Add Entry
                        </Button>
                    </CardFooter>
                </Card>
            )}
            {!isAdding && (
                <Button className={"w-full"}
                    variant='outline'
                    onClick={() => setIsAdding(true)}>
                    <PlusCircle className={"h-4 w-4 mr-2"} />
                    Add {type}
                </Button>
            )}
        </div>
    )
}

export default EntryForm
