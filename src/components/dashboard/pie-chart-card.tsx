"use client"

import * as React from "react"
import { Pie, PieChart, Sector } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
} from "@/components/ui/chart"
import { pieChartData } from "@/lib/data"

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  chrome: {
    label: "Chrome",
    color: "hsl(var(--chart-1))",
  },
  safari: {
    label: "Safari",
    color: "hsl(var(--chart-2))",
  },
  firefox: {
    label: "Firefox",
    color: "hsl(var(--chart-3))",
  },
  edge: {
    label: "Edge",
    color: "hsl(var(--chart-4))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--chart-5))",
  },
}

export function PieChartCard() {
  const id = "browsers-chart"
  const [activeBrowser, setActiveBrowser] = React.useState(
    pieChartData[0].browser
  )

  const activeIndex = React.useMemo(
    () => pieChartData.findIndex((item) => item.browser === activeBrowser),
    [activeBrowser]
  )
  const allVisitors = React.useMemo(
    () => pieChartData.reduce((acc, curr) => acc + curr.visitors, 0),
    []
  )

  return (
    <Card data-chart={id} className="flex flex-col">
      <CardHeader className="items-center pb-0">
        <CardTitle>Traffic by Browser</CardTitle>
        <CardDescription>January - June 2024</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <Pie
              data={pieChartData}
              dataKey="visitors"
              nameKey="browser"
              innerRadius={60}
              strokeWidth={5}
              activeIndex={activeIndex}
              activeShape={({
                outerRadius = 0,
                ...props
              }) => (
                <g>
                  <Sector {...props} outerRadius={outerRadius + 10} />
                  <Sector
                    {...props}
                    outerRadius={outerRadius}
                    innerRadius={outerRadius - 4}
                  />
                </g>
              )}
              onMouseOver={(_, index) => {
                setActiveBrowser(pieChartData[index].browser)
              }}
            >
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardContent className="flex flex-col items-center justify-center gap-1.5 p-4">
        <span className="text-2xl font-bold">
            {pieChartData[activeIndex].visitors}
        </span>
        <span className="text-sm capitalize text-muted-foreground">
            {pieChartData[activeIndex].browser}
        </span>
      </CardContent>
    </Card>
  )
}
