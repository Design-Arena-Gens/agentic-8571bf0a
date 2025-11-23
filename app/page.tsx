import BottleShowcase from "@/components/BottleShowcase";
import CameraOrbit from "@/components/CameraOrbit";
import CinematicPanels from "@/components/CinematicPanels";

export default function Page() {
  return (
    <main className="flex min-h-screen flex-col bg-black text-[#f8efe2]">
      <BottleShowcase />
      <CinematicPanels />
      <CameraOrbit />
      <footer className="border-t border-white/5 bg-black/80 px-6 py-16 text-center text-sm text-[#f8efe2]/60 sm:px-12">
        <p className="font-body tracking-[0.4em] text-regalGold/80">
          Crafted in 4K imagination · Ultra realistic · Royal essence
        </p>
        <p className="mt-4 text-xs uppercase tracking-[0.5em] text-[#f8efe2]/50">
          Ameerat Al Arab · Luxurious. Cinematic. Eternal.
        </p>
      </footer>
    </main>
  );
}
