import '../index.css'
import NavbarN from '../components/navbarNonLogin'
import BaseCard from '../components/BaseCard'
import '../../public/gambarKos.png'
import Footer from '../components/footer'

export default function landPage() {

    return(
        <div>
        <NavbarN />
            <div className="bg-image h-screen top-0 relative">
                <div className="absolute inset-0 bg-white/15 flex items-center justify-center">
                    <p className='font-sans text-3xl font-bold glow-text text-white'>Your Next Room is Just a Click Away</p>
                </div>
            </div>
            <div className='h-150 bg-cream flex justify-between items-center px-20'>
                <div>
                    <BaseCard 
                        image='gambarKos.png'
                        title="Kos 1"
                        description="Deskripsi singkat"
                        price={1500000}
                        location={"Jakarta, Indonesia"}
                        additionalInfo={"Kamar mandi dalam, AC, WiFi"}
                    />
                </div>
                <div>
                    <BaseCard 
                        image="gambarKos.png"
                        title="Kos 2"
                        description="Deskripsi singkat"
                        price={1200000}
                        location={"Bandung, Indonesia"}
                        additionalInfo={"Kamar mandi luar, Non-AC, WiFi"}
                    />
                </div>
                <div>
                    <BaseCard
                        image="gambarKos.png"
                        title="Kos 3"
                        description="Deskripsi singkat"
                        price={1000000}
                        location={"Surabaya, Indonesia"}
                        additionalInfo={"Kamar mandi dalam, AC, No WiFi"}
                    />
                </div>
            </div>
        <Footer />
        </div>
    )
}