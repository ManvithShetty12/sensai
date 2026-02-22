"use client"
import React, { useEffect, useState } from 'react'
import { format } from 'date-fns';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';


const PerformanceChart = ({ assessments }) => {
  // why this variable are stored in square braket and others are are curly
  const [chartData, setChartData] = useState([]);

  useEffect(() => {
    if (assessments) {
      // what is the use of this 
      const formattedData = assessments.map((assessment,index) => ({
        // how to remove this index value while hover
        date:`${format(new Date(assessment.createdAt), "MMM dd")} (#${index + 1})`,
        score: assessment.quizScore,
      }))
      

      setChartData(formattedData);
      // format(new Date(assessment.createdAt), "MMM dd"),
    }
  }, [assessments])
  return (
    <Card>
      <CardHeader>
        <CardTitle className={"text-3xl md:text-4xl font-extrabold tracking-tighter text-transparent bg-clip-text pb-2 pr-2 bg-gradient-to-b from-gray-400 via-gray-200 to-gray-600"}>Performance Trend</CardTitle>
        <CardDescription>Your quiz scores over time</CardDescription>
        <CardAction>Card Action</CardAction>
      </CardHeader>
      <CardContent>
        <div className='h-[300px]'>
          <LineChart
            style={{ width: '100%', height: '100%', maxHeight: '70vh', aspectRatio: 1.618 }}
            responsive
            data={chartData}
           
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis domain={[0,100]} />
            <Tooltip content={({active,payload})=>{
              console.log(payload)
              if(active && payload?.length){
                return(
                  // what is (bg-background) and (shadow-md)
                  <div className='bg-background border rounded-lg p-2 shadow-md'>
                    <p className='text-sm font-medium'>Score: {payload[0].value}%</p>
                    <p className='text-xs text-muted-foreground'>{payload[0].payload.date}</p>
                  </div>
                )
              }
            }} />
            <Legend />
            <Line type="monotone" dataKey="score" stroke="#8884d8" strokeWidth={2} activeDot={{ r: 8 }}  />
            {/* <Line type="monotone" dataKey="uv" stroke="#82ca9d" activeDot={{ r: 8 }} /> */}
            {/* <RechartsDevtools /> */}
          </LineChart>
        </div>
      </CardContent>
    </Card>
  )
}

export default PerformanceChart
