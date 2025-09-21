import { Hero } from "@/components/hero";
import { SongSelector } from "@/components/song-selector";
import { SpotifyConnect } from "@/components/spotify-connect";

export default function Home() {
    return (
        <div className="flex flex-col space-y-10 items-center justify-center h-screen">
            <Hero />
            <SpotifyConnect />
            <SongSelector />
        </div>
    );
}
