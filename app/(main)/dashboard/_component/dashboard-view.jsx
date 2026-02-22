"use client"
import React from 'react'
import { Brain, BriefcaseIcon, TrendingUp } from 'lucide-react';
import { TrendingDown } from 'lucide-react';
import { LineChart } from 'lucide-react';
import { format, formatDistanceToNow } from "date-fns";
import { Badge } from "@/components/ui/badge"
//cards import
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { Progress } from "@/components/ui/progress"

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';






const DashboardView = ({ insights }) => {
  console.log(insights)
  const insights_salaryRange = insights?.salaryRanges ?? []
  const salaryData = insights_salaryRange.map((range) => {
    return {
      name: range.role,
      min: range.min / 1000,
      median: range.median / 1000,
      max: range.max / 1000,
    };
  });
  const getDemandLevelColor = (level) => {
    // learn about switch statement
    switch (level.toLowerCase()) {
      case "high":
        return "bg-green-500";
      case "medium":
        return "bg-yellow-500";
      case "low":
        return "bg-red-500";
      default:
        return "bg-gray-500";
    }
  };

  const getMarketOutlookInfo = (outlook) => {
    switch (outlook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-green-500" };
      case "neutral":
        return { icon: LineChart, color: "text-yellow-500" };
      case "negative":
        return { icon: TrendingDown, color: "text-red-500" };
      default:
        return { icon: LineChart, color: "text-gray-500" };
    }
  };

  const OutLookIcon = getMarketOutlookInfo(insights.marketOutlook).icon;
  const outLookColor = getMarketOutlookInfo(insights.marketOutlook).color;

  // for date
  // important this (npm i date-fns) and below two methods
  const lastUpdatedLate = format(new Date(insights.lastUpdated), "dd/MM/yyyy");
  const nextUpdateDistance = formatDistanceToNow(new Date(insights.nextUpdate), { addSuffix: true });




  return (
    <div className='space-y-2'>
      <div>
        <Badge variant="outline">Last updated:{lastUpdatedLate}</Badge>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
        <Card>
          <CardHeader className='flex items-center justify-between space-y-0 pb-2'>
            <CardTitle className={"text-sm font-medium"}>Market Outlook</CardTitle>
            {/* Any capitalized variable that points to a function or class can be used as a component. */}
            <OutLookIcon className={`h-4 w-4 ${outLookColor}`} />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{insights?.marketOutlook?.toUpperCase()}</div>
            {/* what is the use of this text-muted-foreground */}
            <p className='text-xs text-muted-foreground'>Next Update {nextUpdateDistance}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex items-center justify-between space-y-0 pb-2'>
            <CardTitle className={"text-sm font-medium"}>Industry growth</CardTitle>
            {/* Any capitalized variable that points to a function or class can be used as a component. */}
            <OutLookIcon className={`h-4 w-4 ${outLookColor}`} />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{insights.growthRate.toFixed(1)}%</div>
            {/* what is the use of this text-muted-foreground */}
            <Progress value={insights.growthRate} className={"mt-2"} />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex items-center justify-between space-y-0 pb-2'>
            <CardTitle className={"text-sm font-medium"}>Demand level</CardTitle>
            {/* Any capitalized variable that points to a function or class can be used as a component. */}
            <BriefcaseIcon className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='text-2xl font-bold'>{insights.demandLevel}</div>
            <div className={`h-2 w-full rounded-full mt-2 ${getDemandLevelColor(insights.demandLevel)}`}></div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className='flex items-center justify-between space-y-0 pb-2'>
            <CardTitle className={"text-sm font-medium"}>Top Skills</CardTitle>
            {/* Any capitalized variable that points to a function or class can be used as a component. */}
            <Brain className='h-4 w-4 text-muted-foreground' />
          </CardHeader>
          <CardContent>
            <div className='flex flex-wrap gap-1'>{insights.topSkills.map((skill) =>
              (<Badge key={skill} variant={"secondary"}>{skill}</Badge>))}</div>
          </CardContent>
        </Card>

      </div>
      <Card>
        <CardHeader >
          <CardTitle >Salary Range by Roles</CardTitle>
          <CardDescription>Displaying minimum, median,and maximum salaries(in thousands)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className='h-[600px]'>
            <BarChart
              style={{ width: '100%', height: "100%", aspectRatio: 1.618 }}
              // important
              responsive
              data={salaryData}
            // margin={{
            //   top: 5,
            //   right: 0,
            //   left: 0,
            //   bottom: 5,
            // }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis width="auto" />
              {/* hor this prop works */}
              {/* where this content comes from */}
              <Tooltip content={({ active, payload, label }) => {
                if (active && payload && payload.length) {
                  return (
                    // how this shadow works
                    <div className='bg-background border rounded-lg p-2 shadow-md'>
                      <p className='font-medium'>{label}</p>
                      {payload.map((item) => (
                        <p key={item.name} className='text-sm'>
                          {item.name}:${item.value}K
                        </p>
                      ))}
                    </div>
                  )
                }
              }} />
              <Legend />
              {/* what is this radius */}
              <Bar dataKey="min" fill="#94a3b8" />
              <Bar dataKey="median" fill="#64748b" />
              <Bar dataKey="max" fill="#475569" />
              {/* <RechartsDevtools /> */}
            </BarChart>
          </div>
        </CardContent>
      </Card>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        <Card>
          <CardHeader >
            <CardTitle >key Industry Trends</CardTitle>
            <CardDescription>Current trends shaping the industry</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className='space-y-4'>
              {
                insights.keyTrends.map((item, index) => (
                  <li className='flex items-start space-x-2' key={index}>
                    {/* we use thi because the shadcn removes the dot properties from this list */}
                    <div className='h-2 w-2 mt-2 rounded-full bg-primary' />
                    <span>{item}</span>
                  </li>
                ))
              }
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader >
            <CardTitle >Recommended Skills</CardTitle>
            <CardDescription>Skills to consider developing</CardDescription>
          </CardHeader>
          <CardContent>
            <div className='flex flex-wrap gap-2'>
              {insights.recommendedSkills.map((skill) => (
                <Badge key={skill} variant={"outline"}>{skill}</Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

export default DashboardView
