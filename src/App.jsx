import './App.css'
import Cover from './components/Cover'
import TableOfContents from './components/TableOfContents'
import WorldBuilding from './components/WorldBuilding'
import MegatrendsAnalysis from './components/MegatrendsAnalysis'
import Manifiesto from './components/Manifiesto'
import CaseStudies from './components/CaseStudies'
import ResearchConclusions from './components/ResearchConclusions'
import LocationAnalysis from './components/LocationAnalysis'
import ProjectObjective from './components/ProjectObjective'
import Experimentation from './components/Experimentation'
import SpeculativeProposal from './components/SpeculativeProposal'
import FinalPrototype from './components/FinalPrototype'

function App() {
  return (
    <main className="app-container">
      <Cover />
      <TableOfContents />
      <WorldBuilding />
      <MegatrendsAnalysis />
      <Manifiesto />
      <CaseStudies />
      <ResearchConclusions />
      <LocationAnalysis />
      <ProjectObjective />
      <Experimentation />
      <SpeculativeProposal />
      <FinalPrototype />
    </main>
  )
}

export default App
