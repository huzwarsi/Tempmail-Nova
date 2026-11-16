import Link from 'next/link';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <div className="hero-intro">
      <div>
        <span className="section-kicker">FREE DISPOSABLE EMAIL. NO SIGNUP.</span>
        <h1 id="hero-heading">Create a Free Burner Email in Seconds</h1>
      </div>
      <div className="hero-explanation">
        <p>Generate a disposable temp mail address to receive verification codes and one-time messages without sharing your personal email. Your temporary inbox is ready instantly, no signup required.</p>
        <Link href="#how-it-works" data-track="click_how_it_works">How it works <ArrowDown size={15} aria-hidden="true" /></Link>
      </div>
    </div>
  );
}
