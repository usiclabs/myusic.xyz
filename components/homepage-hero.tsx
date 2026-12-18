"use client"

import Image from "next/image"
import Link from "next/link"
import useSWR from "swr"
import { ArrowDownRight, ArrowUpRight, AudioLines, Disc3, Pause, Play } from "lucide-react"
import type { TrackWithArtist } from "@/types/database"
import { useAudioPlayer } from "@/lib/audio-player-context"

async function loadTracks(url: string): Promise<TrackWithArtist[]> {
  const response = await fetch(url)
  if (!response.ok) throw new Error("Featured track unavailable")
  return response.json()
}

function ListeningRoom() {
  const { data } = useSWR('/api/tracks/trending?time=all', loadTracks, { revalidateOnFocus: false })
  const track = Array.isArray(data) ? data.find(item => item.audio_url && item.content_type === 'audio') : null
  const { currentTrack, isPlaying, playTrack, pause, resume } = useAudioPlayer()
  const selected = !!track && currentTrack?.id === track.id
  return <aside aria-label="Listening room" className="flex w-full max-w-xs items-center justify-between gap-4 rounded-xl border border-foreground/20 bg-background/85 px-4 py-3 text-foreground backdrop-blur-md">
    <div className="min-w-0"><p className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground"><Disc3 size={14} aria-hidden />Listening room</p><Link href={track ? `/track/${track.id}` : '/artists'} className="mt-1 block truncate font-medium hover:underline">{track?.title || 'Meet the artists'}</Link></div>
    {track ? <button type="button" aria-label={`${selected && isPlaying ? 'Pause' : 'Play'} ${track.title}`} onClick={() => selected ? isPlaying ? pause() : resume() : playTrack(track, [track])} className="grid size-11 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground">{selected && isPlaying ? <Pause size={18}/> : <Play size={18}/>}</button> : <Link href="/artists" aria-label="Browse the artist directory" className="grid size-11 shrink-0 place-items-center rounded-full border border-foreground/30 hover:border-foreground"><ArrowUpRight size={20}/></Link>}
  </aside>
}

export function HomepageHero() {
  return <section aria-labelledby="listening-title" className="bg-background text-foreground">
    <div className="relative isolate overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[62%] sm:inset-y-0 sm:left-[24%] sm:h-full">
        <Image priority fill sizes="(min-width: 640px) 76vw, 100vw" className="object-cover object-center" src="/images/listening-room.webp" alt="" />
        <div className="absolute inset-0 bg-linear-to-b from-background via-background/15 to-background/45 sm:bg-linear-to-r sm:via-background/35 sm:to-transparent" />
      </div>
      <div className="mx-auto flex max-w-[1512px] flex-col justify-between gap-32 px-5 pt-10 pb-5 sm:min-h-[32rem] sm:flex-row sm:items-end sm:gap-4 sm:px-[4.5%] sm:py-10 lg:min-h-[38rem]">
        <div className="sm:self-center"><p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[.16em] text-foreground/80"><AudioLines size={18} className="text-accent" aria-hidden/> Independent music platform</p>
          <h1 id="listening-title" className="mt-5 font-sans text-[clamp(4rem,9.4vw,9rem)] font-semibold leading-[.9] tracking-[-.075em]">Sound,<br/><span className="text-accent">unfiltered.</span></h1>
          <p className="mt-6 max-w-xs text-pretty text-base leading-relaxed text-foreground/85 sm:max-w-sm">Discover independent music and support the artists behind every track you play.</p>
          <div className="mt-7 flex flex-wrap items-center gap-3"><Link className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90" href="/explore"><Play size={14} fill="currentColor" aria-hidden/> Explore music</Link><Link className="inline-flex min-h-12 items-center gap-2 rounded-full border border-foreground/25 bg-background/70 px-4 text-sm font-medium hover:border-foreground" href="#for-artists">For artists <ArrowDownRight size={16} aria-hidden/></Link></div>
        </div><div className="flex justify-end sm:w-60 lg:w-72"><ListeningRoom /></div>
      </div>
    </div>
    <nav aria-label="Landing page sections" className="border-y border-border"><div className="mx-auto flex max-w-[1512px] flex-wrap items-center gap-x-6 px-5 sm:px-[4.5%]"><span className="mr-auto hidden font-mono text-xs uppercase tracking-widest text-muted-foreground sm:block">Explore MyUSIC</span>{[['#discover','Featured artists'],['#trending','Trending'],['#how-it-works','How it works']].map(([href,label]) => <Link key={href} href={href} className="inline-flex min-h-12 items-center gap-1 text-sm font-medium hover:underline">{label}<ArrowDownRight size={14} aria-hidden className="text-muted-foreground"/></Link>)}</div></nav>
  </section>
}
