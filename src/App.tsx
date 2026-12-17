import { Snowfall } from './components/Snowfall'
import { HollyCorners } from './components/HollyCorners'
import { SoundReveal } from './components/SoundReveal'
import './App.css'

const flyingMom = 'https://mtubxtuvfxoiey2l.public.blob.vercel-storage.com/Gemini_Generated_Image%20%281%29.jpeg';
const familyPic = 'https://mtubxtuvfxoiey2l.public.blob.vercel-storage.com/family.png'
const foodPic = 'https://mtubxtuvfxoiey2l.public.blob.vercel-storage.com/food.png'
const ingmarPic = 'https://mtubxtuvfxoiey2l.public.blob.vercel-storage.com/mom-ingmar.png'
const lilyPic = 'https://mtubxtuvfxoiey2l.public.blob.vercel-storage.com/lily-mom.png'
const grandmaPic = 'https://mtubxtuvfxoiey2l.public.blob.vercel-storage.com/mom-grandma.png'

export default function App() {
  return (
    <div className="app">
      <Snowfall />
      <HollyCorners />

      <main className="content">
        <div className="oval-frame">
          <img src={flyingMom} alt="Description" />
        </div>
        <header className="hero">
          <h1 className="hero__title">
            Merry Christmas
            <br />
            Super mom
          </h1>
          <p className="hero__subtitle">
            Why my mom is the best
            <br />
            A Christmas tribute
          </p>
        </header>

        <div className="cards" aria-hidden="true">
          <div className="cards__picture">
            <img src={familyPic} alt="Description" />
          </div>
        </div>
        <p className="hero__subtitle">
          Mom always have something to drink
          <br />
          <SoundReveal>That's because she is a super mom</SoundReveal>
        </p>

        <div className="cards" aria-hidden="true">
          <div className="cards__picture">
            <img src={foodPic} alt="Description" />
          </div>
        </div>
        <p className="hero__subtitle">
          Mom always have something to eat
          <br />
          <SoundReveal>That's because she is a super mom</SoundReveal>
        </p>

        <div className="cards" aria-hidden="true">
          <div className="cards__picture">
            <img src={ingmarPic} alt="Description" />
          </div>
        </div>
        <p className="hero__subtitle">
          Maybe it is because she <span className='spanText'>has</span> love
        </p>

        <div className="cards" aria-hidden="true">
          <div className="cards__picture">
            <img src={lilyPic} alt="Description" />
          </div>
        </div>
        <p className="hero__subtitle">
          Maybe it is because she <span className='spanText'>gives</span> love
        </p>
        <p className="orMaybeText">... or maybe ...</p>

        <div className="cards" aria-hidden="true">
          <div className="cards__picture">
            <img src={grandmaPic} alt="Description" />
          </div>
        </div>
        <p className="hero__subtitle">
          it is because she had a super mom too
        </p>

      </main>
    </div>
  )
}
