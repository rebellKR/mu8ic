"use client";

import { MinimalistHero } from "@/components/MinimalistHero";

export default function Home() {
  return (
    <main>
      <MinimalistHero
        logoText="裏街コード"
        navLinks={[
          { label: "FEATURES", href: "#features" },
          { label: "PRICING", href: "#pricing" },
          { label: "CONTACT", href: "#contact" },
        ]}
        mainText="あなたのイメージを、そのまま音楽に。"
        readMoreLink="#about"
        imageSrc="https://ik.imagekit.io/fpxbgsota/image%2013.png?updatedAt=1753531863793"
        imageAlt="裏街コード hero image"
        overlayText={{ part1: "Create Your", part2: "Sound" }}
      />
    </main>
  );
}