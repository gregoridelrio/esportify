import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/home/hero"
import { SearchBar } from "@/components/home/search-bar"
import { Filters } from "@/components/home/filters"
import { CourtList } from "@/components/home/court-list"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf8ff] text-[#131b2e] flex flex-col selection:bg-[#c3f400] selection:text-[#161e00]">
      <Navbar />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 md:gap-8 md:px-10 md:py-10">
        <Hero />
        <SearchBar />
        <Filters />
        <CourtList />
      </main>
    </div>
  )
}
