import React from 'react'
import Card from './components/card'
import Navbar from './components/navbar'

const App = () => {
  return (
  <>
    <Navbar />
    <div className="parent">
      <Card user ="Bobby " description="A passionate developer." /> 
      <Card user ="Bobby " description="A passionate developer." /> 
      <Card user ="Bobby " description="A passionate developer." /> 
      <Card user ="Anuj" description="A creative designer." /> 
      <Card user ="Anuj" description="A creative designer." /> 
      <Card user ="Anuj" description="A creative designer." /> 
      <Card user ="Anuj" description="A creative designer." /> 
      <Card user ="Anuj" description="A creative designer." /> 
    </div>
  </>
  )
}

export default App
