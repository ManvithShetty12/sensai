"use client"
import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { onboardingSchema } from '@/app/lib/schema'
import { useRouter } from 'next/navigation'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import useFetch from '@/hooks/user-fetch'
import { updateUser } from '@/actions/user'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'


const OnBoardingForm = ({ industries }) => {
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const router = useRouter();

  const { loading: updateLoading,
    fn: updateUserFn,
    data: updateResult } = useFetch(updateUser)

  const { register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue } = useForm({ resolver: zodResolver(onboardingSchema) })
  const watchIndustry = watch("industry")

  const onSubmit = async (value) => {
    // console.log(value,formattedIndustry)
    
    try {
      const formattedIndustry = `${value.industry}-${value.subIndustry.toLowerCase().replace(/ /g, "-")}`;
      await updateUserFn({
        ...value,
        industry: formattedIndustry
      })
    } catch (error) {
      console.error("Onboarding error", error)
    }
  }
// HOW IT WORKS
  useEffect(() => {
    if (updateResult?.success && !updateLoading) {
      toast.success("Profile completed successfully!")
      router.push("/dashboard");
      // router.refresh();
    }
  }, [updateResult, updateLoading])
  return (
    <div className='flex items-center justify-center bg-background'>
      {/* important about the w-full and max-w-lg */}
      <Card className={"w-full max-w-lg mt-10 mx-2  "}>
        <CardHeader>
          <CardTitle className={"text-4xl bg-gradient-to-b from-gray-400 via-gray-200 to-gray-600 font-extrabold tracking-tighter text-transparent bg-clip-text pb-2 pr-2"}>Complete Your Profile</CardTitle>
          <CardDescription>Select your industry to get personalized career insights and recommendations.</CardDescription>
        </CardHeader>
        <CardContent>
          <form className={"space-y-6"} onSubmit={handleSubmit(onSubmit)}>
            <div className='space-y-2'>
              {/* important */}
              <Label htmlFor="industry">Industry</Label>
              <Select onValueChange={(value) => {
                setValue("industry", value)
                // important if you are using a arrow function use return when the flower braket is there otherwise donot use it so it direct return
                setSelectedIndustry(industries.find((ind) =>
                  ind.id === value
                ))
                setValue("subIndustry", "")
              }}>
                <SelectTrigger id={"industry"} className={"w-full"}>
                  <SelectValue placeholder="Select an industry" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((ind) =>
                    (<SelectItem value={ind.id} key={ind.id}>{ind.name}</SelectItem>)
                  )}
                </SelectContent>
              </Select>
              {/* important */}
              {errors.industry && (<p className='text-sm text-red-500'>{errors.industry.message}</p>)}
            </div>
            {/* important */}
            {watchIndustry && (
              <div className='space-y-2'>
                {/* important */}
                <Label htmlFor="subIndustry">Specialization</Label>
                <Select onValueChange={(value) => { setValue("subIndustry", value) }}>
                  <SelectTrigger id='subIndustry' className={"w-full"}>
                    <SelectValue placeholder="Select an industry" />
                  </SelectTrigger>
                  <SelectContent>
                    {selectedIndustry?.subIndustries.map((ind) => {
                      return <SelectItem value={ind} key={ind}>{ind}</SelectItem>
                    }

                    )}
                  </SelectContent>
                </Select>
                {/* important */}
                {errors.subIndustry && (<p className='text-sm text-red-500'>{errors.subIndustry.message}</p>)}
              </div>)}
            <div className='space-y-2'>
              {/* important */}
              {/* what is the use of this label */}
              <Label htmlFor="experience">Years of Experience</Label>
              <Input id={"experience"}
                type={"number"}
                min="0"
                max="50"
                placeholder="Enter years of experience"
                {...register("experience")} />
              {/* important */}
              {errors.experience && (<p className='text-sm text-red-500'>{errors.experience.message}</p>)}
            </div>
            <div className='space-y-2'>
              {/* important */}
              {/* what is the use of this label */}
              <Label htmlFor="skills">Skills</Label>
              <Input id={"skills"}
                placeholder="e.g.,Python,JavaScript,Project Management"
                {...register("skills")} />
              {/* text-muted-foreground what is the menaing of this */}
              <p className='text-sm text-muted-foreground'>Seperate multiple skills with commas</p>
              {/* important */}
              {errors.skills && (<p className='text-sm text-red-500'>{errors.skills.message}</p>)}
            </div>
            <div className='space-y-2'>
              <Label htmlFor="bio">Profesional Bio</Label>
              <Textarea id={"bio"}
                placeholder="Tell us about your professional background..."
                {...register("bio")} />
              {errors.bio && (<p className='text-sm text-red-500'>{errors.bio.message}</p>)}
            </div>
            <Button type={"submit"} className={"w-full text-center"}
             disabled={updateLoading}
             >
              {updateLoading ?
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </> : "Complete Profile"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default OnBoardingForm;
