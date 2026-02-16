import React from 'react'
import { CartesianGrid, Area, Legend, Line, ReferenceLine, AreaChart, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, ScatterChart, Scatter, ZAxis, PieChart, Pie } from 'recharts';
// import { RechartsDevtools } from '@recharts/devtools';

const LearnReCharts = () => {
    const details = [
        {
            name:"HTML",
            students:250,
            fee:5000
        },
          {
            name:"CSS",
            students:200,
            fee:6000
        },
          {
            name:"JAVASCRIPT",
            students:300,
            fee:5500
        },
          {
            name:"REACT",
            students:450,
            fee:7000
        },
          {
            name:"NEXT",
            students:530,
            fee:3500
        }
    ]
  return (
    <div>
        <h1>
            RECHARTS
        </h1>
    <ScatterChart data={details} 
     style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      margin={{
        top: 20,
        right: 0,
        bottom: 0,
        left: 0,
      }}>
      <CartesianGrid/>
      <XAxis dataKey="name" />
      <YAxis dataKey="fee"/>
      <Tooltip cursor={{ strokeDasharray: '3 3' }} />
      <Scatter  activeShape={{ fill: 'red' }} name="A school" fill="#8884d8" dataKey="fee"/>
      <Scatter  activeShape={{ fill: 'red' }} name="A school" fill="#8884d8" dataKey="students"/>
    </ScatterChart>

      <ScatterChart data={details} 
     style={{ width: '100%', maxWidth: '700px', maxHeight: '70vh', aspectRatio: 1.618 }}
      responsive
      margin={{
        top: 20,
        right: 0,
        bottom: 0,
        left: 0,
      }}>
      <CartesianGrid/>
      <XAxis dataKey="name" />
      <YAxis dataKey="fee"/>
      <ZAxis dataKey='students'/>
      <Tooltip cursor={{ strokeDasharray: '3 3' }} />
      <Legend/>
      <Scatter  name="B school" dataKey="fee" fill="#82ca9d" shape="triangle"/>
      <Scatter  name="A school" dataKey="students" fill="#0b8fe1" shape="star"/>
    </ScatterChart>

   <PieChart data={details}
         style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
      responsive
   >
    <Pie dataKey="name"  cx="50%"
        cy="50%"
        outerRadius="50%" fill='green'/>
    <Pie dataKey="students"  cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="80%"
        label
        fill='blue'/> 
    <Pie dataKey="fee"   cx="50%"
        cy="50%"
        innerRadius="60%"
        outerRadius="80%"
        fill='green'/>
    <Tooltip/> 
   </PieChart>
      <PieChart data={details}
         style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
      responsive
   >
    <Pie dataKey="students"
    startAngle={180}
        endAngle={0}
    cx="50%"
        cy="50%"
        outerRadius="80%"
        label
        fill='blue'/> 
    
    <Tooltip/> 
   </PieChart>
         <PieChart data={details}
         style={{ width: '100%', height: '100%', maxWidth: '500px', maxHeight: '80vh', aspectRatio: 1 }}
      responsive
   >
    <Pie
    dataKey="students"
        outerRadius="80%"
         innerRadius="80%"
        cornerRadius="50%"
        fill="#8884d8"
        paddingAngle={5}/> 
           <Pie
           dataKey="name"
        outerRadius="80%"
         innerRadius="80%"
        cornerRadius="50%"
        fill="#8884d8"
        paddingAngle={5}/> 
    
    {/* <Tooltip/>  */}
   </PieChart>
    </div>
  )
}

export default LearnReCharts ;