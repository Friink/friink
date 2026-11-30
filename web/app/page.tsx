import Image from 'next/image';
import type { Metadata } from 'next';
import Link from 'next/link';
import styles from './temp/temp.module.css';
import { Header } from '@/components/public-header';
import { PublicRouteGuard } from '@/components/public-route-guard';

export const metadata: Metadata = {
  title: {
    absolute: 'Friink | A place for humans.',
  },
  description: 'A space to speak freely about mental wellbeing, find like-minded people, and explore professional support at your own pace.',
};

export default function TemporaryLandingPage() {
  return (
    <PublicRouteGuard>
      <div className={styles.page}>
        <Header
          landingLinks={[
            { label: 'Community', href: '#how-it-works' },
            { label: 'Professional support', href: '#professionals' },
          ]}
        />
        <main>
          <section className={styles.hero}>
            <div className={`${styles.container} ${styles.heroGrid}`}>
              <div className={styles.heroCopy}>
                <span className={styles.kicker}>Mental wellbeing, at your pace</span>
                <h1>A place to speak <em>freely.</em></h1>
                <p>Talk about what you are going through, find people who understand, and explore professional support if you want it.</p>
                <div className={styles.actions}>
                  <Link className={styles.primaryButton} href="/start">Get started <svg className={styles.ctaIcon} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /><path d="M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
                  <a className={`${styles.primaryButton} ${styles.secondaryButton}`} href="#how-it-works">See how Friink works</a>
                </div>
                <p className={styles.heroNote}>A social space for mental wellbeing, community, and support.</p>
              </div>
              <div className={styles.preview} aria-label="Illustration of the Friink feed">
                <div className={styles.previewTop}>
                  <picture className={styles.previewLogo}>
                    <source media="(prefers-color-scheme: dark)" srcSet="/brand/logoFullWhite.svg" />
                    <Image className={styles.previewLogoImage} src="/brand/logoFullBlack.svg" alt="Friink" width={304} height={175} />
                  </picture>
                  <span className={styles.avatarStack}><i>R</i><i>A</i><i>M</i></span>
                </div>
                <div className={styles.previewTabs}><b>For you</b><span>Following</span><span>People</span></div>
                <article className={styles.post}>
                  <div className={styles.postAuthor}><span className={styles.personAvatar}>S</span><span><b>Sana Ahmed</b><small>@sanaahmed · 2h</small></span><span className={styles.more}>···</span></div>
                  <p>Some days, showing up gently is more than enough. What is one small thing you did for yourself today?</p>
                  <div className={styles.postImage}><span>take it<br />one day<br /><strong>at a time.</strong></span><span className={styles.sun} /></div>
                  <div className={styles.postActions}><span>♡ <small>24</small></span><span>◯ <small>Reply</small></span><span>↗ <small>Share</small></span></div>
                </article>
                <div className={styles.floatingNote}><span>✳</span><span><b>Your pace, your space</b><small>Good conversations start here</small></span></div>
                <span className={styles.orbit} aria-hidden="true" />
              </div>
            </div>
          </section>

          <section className={styles.intro} id="how-it-works">
            <div className={styles.container}>
              <span className={styles.eyebrow}>Speak freely. Find your people.</span>
              <h2>Start with what<br /><em>you want to say.</em></h2>
              <p className={styles.introText}>Friink gives you room to talk about what is on your mind and build community at your own pace.</p>
              <div className={styles.featureGrid}>
                <article className={styles.feature}><span className={styles.featureIcon}>↗</span><small>POSTS</small><h3>Talk about what you are going through.</h3><p>Put your thoughts and difficulties into words, and join conversations when you feel like it.</p></article>
                <article className={styles.feature}><span className={styles.featureIcon}>◎</span><small>COMMUNITY</small><h3>Find people who understand.</h3><p>Connect with like-minded people and keep conversations going through chat.</p></article>
              </div>
            </div>

          </section>

          <section className={styles.manifesto} id="professionals">
            <div className={`${styles.container} ${styles.manifestoGrid}`}>
              <div className={styles.supportImage}>
                <Image src="/media/pexels-ryank-17841014.jpg" alt="Turquoise lake and forested cliffs beneath a bright sky" width={900} height={620} />
              </div>
              <div><span className={styles.eyebrow}>Professional support, when you want it</span><h2>Explore help at <em>your own pace.</em></h2><p>Explore therapists, find someone who feels suitable, then decide whether to connect or start therapy.</p><Link className={styles.textButton} href="/start">Get started on Friink</Link></div>
            </div>

          </section>

          <section className={styles.closing}>
            <div className={`${styles.container} ${styles.closingGrid}`}>
              <span className={styles.eyebrow}>Friink is live</span>
              <h2>Begin with whatever is on your mind.</h2>
              <p>Join Friink and take the next step when you feel ready.</p>
              <Link className={styles.primaryButton} href="/start">Create your account <svg className={styles.ctaIcon} aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 12H19" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /><path d="M13 6L19 12L13 18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg></Link>
            </div>
          </section>
        </main>
        <footer className={styles.footer}><div className={styles.container}><Link href="/" className={styles.footerLogo} aria-label="Friink home"><picture><source media="(prefers-color-scheme: dark)" srcSet="/brand/logoWhite.svg" /><Image src="/brand/logoBlack.svg" alt="" width={96} height={97} /></picture></Link><span>© 2026 Friink · Built for humans.</span></div></footer>
      </div>
    </PublicRouteGuard>
  );
}
