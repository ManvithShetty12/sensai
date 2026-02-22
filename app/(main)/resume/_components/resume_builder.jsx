"use client"
import React, { useEffect, useState } from 'react'
import { AlertCircle, Download, Save, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { resumeSchema } from '@/app/lib/schema'
import useFetch from '@/hooks/user-fetch'
import { saveResume } from '@/actions/resume'
import { Input } from '@/components/ui/input'
import { Controller } from 'react-hook-form'
import { Textarea } from '@/components/ui/textarea'
import EntryForm from './entry_form'
import { Edit } from 'lucide-react'
import { Monitor } from 'lucide-react'
import { entriesToMarkdown } from '@/app/lib/helper'
import MDEditor from '@uiw/react-md-editor'
import { useUser } from '@clerk/nextjs'
import html2pdf from 'html2pdf.js'


const ResumeBuilder = ({ initialContent }) => {
  const [activeTab, setActiveTab] = useState("edit");
  const [resumeMode, setResumeMode] = useState("preview");
  const [previewContent, setPreviewContent] = useState(initialContent);
  const [isGenerating, setIsGenerating] = useState(false);
  const { user } = useUser();

  const { control, register, handleSubmit, watch, formState: { errors } } = useForm({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      contactInfo: {},
      summary: "",
      skills: "",
      experience: [],
      education: [],
      projects: [],
    },
  })
  const {
    loading: isSaving,
    fn: saveResumeFn,
    data: saveResult,
    error: saveError,
  } = useFetch(saveResume);
  //helpfull for the preview the content from the view to preview
  // what is the vlaues in this 
  const formValues = watch();

  useEffect(() => { if (initialContent) setActiveTab("preview") }
    , [initialContent])
  // how it works
  useEffect(() => {
    if (activeTab === "edit") {
      const newContent = getCombinedContent();
      setPreviewContent(newContent ? newContent : initialContent);
    }
  }, [formValues, activeTab])

// Deatail explain this
  useEffect(() => {
    if (saveResult && !isSaving) {
      toast.success("Resume saved successfully!");
    }
    if (saveError) {
      toast.error(saveError.message || "Failed to save resume");
    }
  }, [saveResult, saveError, isSaving]);
  // detaily explain why it used and how it will works
  const getContactMarkdown = () => {
    const { contactInfo } = formValues;
    const parts = [];
    if (contactInfo.email) parts.push(`📧 ${contactInfo.email}`);
    if (contactInfo.mobile) parts.push(`📱 ${contactInfo.mobile}`);
    if (contactInfo.linkedin)
      parts.push(`💼 [LinkedIn](${contactInfo.linkedin})`);
    if (contactInfo.twitter) parts.push(`🐦 [Twitter](${contactInfo.twitter})`);

    return parts.length > 0
      ? `## <div align="center">${user?.fullName}</div>
        \n\n<div align="center">\n\n${parts.join(" | ")}\n\n</div>`
      : "";
  }

  const getCombinedContent = () => {
    const { summary, skills, experience, education, projects } = formValues;
    return [
      getContactMarkdown(),
      summary && `## Professional Summary\n\n${summary}`,
      skills && `## Skills\n\n${skills}`,
      entriesToMarkdown(experience, "Work Experience"),
      entriesToMarkdown(education, "Education"),
      entriesToMarkdown(projects, "Projects"),
    ]
      .filter(Boolean)
      .join("\n\n")
  }

  const onSubmit = async () => {
    try {
      await saveResume(previewContent)
    } catch (error) {
      console.error("Save error", error)
    }
  }
  // how this works line by line details
  // const generatePdf = async () => {
  //   setIsGenerating(true);

  //   try {
  //     const element = document.getElementById("resume-pdf")
  //     const opt = {
  //       margin: [15, 15],
  //       filename: "resume.pdf",
  //       image: { type: "jpeg", quality: 0.98 },
  //       html2canvas: { scale: 2 },
  //       jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
  //     };
  //     await html2pdf().set(opt).from(element).save();
  //   } catch (error) {
  //     console.log("Pdf generating error", error)
  //   } finally {
  //     setIsGenerating(false);
  //   }
  const generatePdf = async () => {
  setIsGenerating(true);

  try {
    const element = document.getElementById("resume-pdf");
    const opt = {
      margin: [15, 15],
      filename: "resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { 
        scale: 2,
        useCORS: true, // Helpful if you have external images
        letterRendering: true,
        // ADD THIS: Ignore specific elements or styles that might crash it
        logging: false,
      },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    // Before saving, ensure the background is a standard hex color
    element.style.backgroundColor = "#ffffff"; 

    await html2pdf().set(opt).from(element).save();
  } catch (error) {
    console.error("Pdf generating error", error);
  } finally {
    setIsGenerating(false);
  }
}

  
  return (
    <div className='space-y-2'>
      <div className='flex flex-col md:flex-row justify-between items-center gap-2'>
        <h1 className='font-bold text-5xl md:text-6xl font-extrabold tracking-tighter text-transparent bg-clip-text pb-2 pr-2 bg-gradient-to-b from-gray-400 via-gray-200 to-gray-600'>
          Resume Builder
        </h1>

        <div className='space-x-2'>
          <Button variant='destructive' onClick={onSubmit} disabled={isSaving}>
            {/* is this Save component block and line scope */}
            {isSaving ? (
              <>
                <Loader2 className='h-4 w-4 animate-spin' />
                Saving...

              </>
            ) : (
              <>
                <Save className='h-4 w-4' />
                Save
              </>
            )}
          </Button>
          {/* download not working */}
          <Button onClick={generatePdf} disabled={isGenerating} >
            {/* is this Save component block and line scope */}
            {isGenerating ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Generating pdf...
              </>
            ) : (
              <>
                <Download className='h-4 w-4' />
                Download pdf
              </>
            )}
          </Button>
        </div>
      </div>
      {/* when we give the reference of the function,it will execute the function when the event occurs  */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="edit">Form</TabsTrigger>
          <TabsTrigger value="preview">Markdown</TabsTrigger>
        </TabsList>
        <TabsContent value="edit">
          {/* how do it send data */}
          <form className='space-y-8'>
            <div className='space-y-4'>
              <h3 className='text-lg font-medium'>Contact Information</h3>
              <div className='grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border rounded-lg bg-muted/50'>
                <div className='space-y-2'>
                  {/* what is the use of this label is it neccessary */}
                  <label className='text-sm font-medium'>Email</label>
                  <Input
                    {...register("contactInfo.email")}
                    type="email"
                    placeholder={'your@email.com'}
                    error={errors.contactInfo?.email}
                  />

                  {errors.contactInfo?.email && (
                    <p className='text-sm text-red-500'>
                      {errors.contactInfo?.email.message}
                    </p>
                  )}
                </div>

                <div className='space-y-2'>
                  {/* what is the use of this label is it neccessary */}
                  <label className='text-sm font-medium'>Mobile Number</label>
                  <Input
                    {...register("contactInfo.mobile")}
                    type="tel"
                    placeholder={'+1 23 456 78900'}
                    error={errors.contactInfo?.mobile}
                  />

                  {errors.contactInfo?.mobile && (
                    <p className='text-sm text-red-500'>
                      {errors.contactInfo?.mobile.message}
                    </p>
                  )}
                </div>

                <div className='space-y-2'>
                  {/* what is the use of this label is it neccessary */}
                  <label className='text-sm font-medium'>LinkedIn URL</label>
                  <Input
                    {...register("contactInfo.linkedin")}
                    type="url"
                    placeholder={'https://linkedin.com/in/your-profile'}
                    error={errors.contactInfo?.linkedin}
                  />

                  {errors.contactInfo?.linkedin && (
                    <p className='text-sm text-red-500'>
                      {errors.contactInfo?.linkedin.message}
                    </p>
                  )}
                </div>

                <div className='spaca-y-2'>
                  {/* what is the use of this label is it neccessary */}
                  <label className='text-sm font-medium'>Twitter/X Profile</label>
                  <Input
                    {...register("contactInfo.twitter")}
                    type="email"
                    placeholder={'https://twitter.com/your-handle'}
                    error={errors.contactInfo?.twitter}
                  />

                  {errors.contactInfo?.twitter && (
                    <p className='text-sm text-red-500'>
                      {errors.contactInfo?.twitter.message}
                    </p>
                  )}
                </div>
              </div>
              <div className='space-y-4'>
                <h3 className='text-lg font-medium'>Professional Summary</h3>
                {/* what is the use of this controller and from where in comes */}
                <Controller
                  name='summary'
                  control={control}
                  // from where the data is feeded to the field object
                  render={({ field }) => (
                    <Textarea
                      {...field}
                      className={"h-32"}
                      placeholder="Write a compelling professional summary..."
                      error={errors.summary}
                    />
                  )}
                />

                {errors.summary && (
                  <p className='text-sm text-red-500'>{errors.summary?.message}</p>
                )}

              </div>

              <div className='space-y-4'>
                <h3 className='text-lg font-medium'>Skills</h3>
                {/* what is the use of this controller and from where in comes */}
                <Controller
                  name='skills'
                  control={control}
                  render={({ field }) => (
                    <Textarea
                      {...field}
                      className={"h-32"}
                      placeholder="List your key skills..."
                      error={errors.skills}
                    />
                  )}
                />

                {errors.skills && (
                  <p className='text-sm text-red-500'>{errors.skills?.message}</p>
                )}
              </div>

              <div className='space-y-4'>
                <h3 className='text-lg font-medium'>Work Experience</h3>
                {/* what is the use of this controller and from where in comes */}
                <Controller
                  name='experience'
                  control={control}
                  render={({ field }) => (
                    <EntryForm
                      // what is the use of this (type={"Experience"})
                      type={"Experience"}
                      entries={field.value}
                      onChange={field.onChange} />
                  )}
                />

                {errors.experience && (
                  <p className='text-sm text-red-500'>{errors.experience?.message}</p>
                )}

              </div>
              <div className='space-y-4'>
                <h3 className='text-lg font-medium'>Education</h3>
                {/* what is the use of this controller and from where in comes */}
                <Controller
                  name='education'
                  control={control}
                  render={({ field }) => (
                    <EntryForm
                      type={"Education"}
                      entries={field.value}
                      onChange={field.onChange} />
                  )}
                />

                {errors.education && (
                  <p className='text-sm text-red-500'>{errors.education?.message}</p>
                )}

              </div>

              <div className='space-y-4'>
                <h3 className='text-lg font-medium'>Projects</h3>
                {/* what is the use of this controller and from where in comes */}
                <Controller
                  name='projects'
                  control={control}
                  render={({ field }) => (
                    <EntryForm
                      //  what is the use of giving this attribute for the entryform component
                      type={"Project"}
                      entries={field.value}
                      onChange={field.onChange} />
                  )}
                />

                {errors.projects && (
                  <p className='text-sm text-red-500'>{errors.projects?.message}</p>
                )}

              </div>
            </div>
          </form>
        </TabsContent>

        <TabsContent value="preview">
          {/* what is the meaning of this (variant='link') */}
          <Button className={"mb-2"} variant='link' type="button" onClick={() =>
            // important logic
            setResumeMode(resumeMode === "preview" ? "edit" : "preview")}>
            {resumeMode === "preview" ? (
              <>
                <Edit className="h-4 w-4" />
                Edit Resume
              </>
            ) : (
              <>
                <Monitor className='h-4 w-4' />
                Show Preview
              </>
            )}
          </Button>

          {resumeMode !== "preview" && (
            <div className='flex p-3 gap-2 items-center border-2 border-yellow-600 text-yellow-600 rounded-mb-2'>
              <AlertCircle className="h-5 w-5" />
              <span className='text-sm'>
                You will lose editied markdown if you update the form data
              </span>
            </div>
          )}

          <div className='border rounded-lg'>
            <MDEditor value={previewContent} onChange={setPreviewContent} height={800} preview={resumeMode} />
          </div>
          <div className='hidden'>
            <div id='resume-pdf'>
              <MDEditor.Markdown
                source={previewContent}
                style={{
                  background: "white",
                  color: "black"
                }}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default ResumeBuilder
