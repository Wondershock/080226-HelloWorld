import HeroImage from "@/components/HeroImage";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-[var(--space-8)] px-[15vw] py-[var(--space-8)]">
      <HeroImage />
      <a href="#order" className="btn-primary">
        Order Now
      </a>
    </main>
  );
}
