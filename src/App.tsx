
import gsap from "gsap"
import { ScrollTrigger, SplitText } from "gsap/all"

//scroll trigger animates based on scroll position
// split text helps to break text so you can animate individual words
gsap.registerPlugin(ScrollTrigger, SplitText)

const App = () => {
  return (
    <div className="flex-center h-[100vh]">
      <h1 className="text-3xl text-indigo-300">hello hehe</h1>
    </div>
  )
}

export default App