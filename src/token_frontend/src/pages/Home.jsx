import { Link } from "react-router-dom";
function Home(){
  return (
    <>
    <div className="bg-[#032B43] text-white w-screen h-screen flex justify-center items-center font-sans">
      <div className="backdrop-blur-lg bg-white/5 border border-white/20 shadow-lg rounded-3xl p-10 max-w-3xl mx-auto text-center transition-all duration-500">
        <h1 className="text-6xl font-extrabold text-[#85CB33] drop-shadow-glow mb-6">
          Mint is Up 🚀
        </h1>
        <p className="text-2xl text-[#EFFFC8] font-medium mb-8">
          A one-stop solution to mint and manage your tokens on-chain.
        </p>
        <Link
          to="/create"
          className="inline-block px-8 py-4 text-lg font-bold rounded-full bg-gradient-to-br from-[#85CB33] to-[#136F63] text-[#032B43] hover:scale-105 hover:shadow-xl transition-all"
        >
          Get Started →
        </Link>
      </div>
    </div>
    </>
  )
}

export default Home;