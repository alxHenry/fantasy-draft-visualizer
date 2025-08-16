import { createFileRoute } from '@tanstack/react-router'
import { getSeasonPlayerData } from '@/data/processing/getSeasonPlayerData'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  console.log(getSeasonPlayerData());

  return (
    <div className="text-center">
      {JSON.stringify(getSeasonPlayerData())}
    </div>
  )
}
