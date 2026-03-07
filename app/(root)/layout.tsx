import Header from "@/components/Header";
import "@/app/globals.css";
import { Inter, Bebas_Neue, Playfair_Display, Roboto_Mono, Oswald } from 'next/font/google'


const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const bebas = Bebas_Neue({ weight: '400', subsets: ['latin'], variable: '--font-bebas' })
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' })
const robotoMono = Roboto_Mono({ subsets: ['latin'], variable: '--font-roboto-mono' })
const oswald = Oswald({ subsets: ['latin'], variable: '--font-oswald' })

const layout = ({children} : {children: React.ReactNode}) => {
  return (
   <main className={`min-h-screen text-gray-400 ${inter.variable} ${bebas.variable} ${playfair.variable} ${robotoMono.variable} ${oswald.variable}`}>
    <Header />
    {children}
    </main>
  )
}

export default layout;
