import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { DocumentMeta } from '../components/DocumentMeta'
import { formatReviewDate } from '../components/GuideSources'
import { SiteFooter } from '../components/SiteFooter'
import { SiteHeader } from '../components/SiteHeader'
import { FOOD_COUNT } from '../data/foods'
import { trackPageView } from '../lib/analytics'

export const ABOUT_META = {
  path: '/about',
  title: 'About GetFibermaxxing & Editorial Standards',
  description:
    'Who runs GetFibermaxxing, where the fiber numbers come from (USDA FoodData Central), how guides are reviewed and corrected, and what this site does not cover.',
  updated: '2026-12-28',
}

export function AboutPage() {
  useEffect(() => {
    trackPageView(ABOUT_META.path)
  }, [])

  return (
    <div className="app">
      <DocumentMeta
        title={ABOUT_META.title}
        description={ABOUT_META.description}
        path={ABOUT_META.path}
      />
      <SiteHeader />
      <article className="legal-page about-page">
        <header className="legal-header">
          <h1>About GetFibermaxxing</h1>
          <p className="legal-updated">
            Last updated: {formatReviewDate(ABOUT_META.updated)}
          </p>
        </header>
        <div className="legal-prose">
          <p>
            GetFibermaxxing is a small, independent project: a free calculator that estimates how much
            dietary fiber is in the meals you type, plus short guides on common high-fiber foods. The
            calculator and guides are free, with no account and no sponsored food ranking. An optional
            paid <Link to="/30-day-plan">30-day plan</Link> supports the site.
          </p>

          <h2 id="editor">Who runs it</h2>
          <p>
            GetFibermaxxing is built and run by <strong>Mira Xin</strong>, an independent developer who
            maintains the calculator’s food database and writes and edits every guide. Because the
            site is independent, no food brand pays for placement, and rankings follow the data alone.
          </p>
          <p>
            Every number on the site can be traced: gram figures come from USDA FoodData Central,
            daily targets from the National Academies Dietary Reference Intakes, and each guide lists
            its sources and the date it was last reviewed. When a figure changes, the review date
            changes with it, and the <a href="#updates">corrections list</a> below records what
            changed and when.
          </p>

          <h2>Where the numbers come from</h2>
          <p>
            Food values come from{' '}
            <a href="https://fdc.nal.usda.gov/" target="_blank" rel="noopener noreferrer">
              USDA FoodData Central
            </a>{' '}
            (SR Legacy), about {FOOD_COUNT.toLocaleString()} foods, plus a few curated staples such as
            psyllium husk and cooked oatmeal. We store fiber per 100 g and scale it to the portion you
            enter, so a guide that says “1 tbsp chia ≈ 4.1 g” shows the gram weight it assumed.
          </p>
          <p>
            Daily targets use the U.S. Adequate Intake for fiber from the{' '}
            <a
              href="https://nap.nationalacademies.org/catalog/10490/dietary-reference-intakes-for-energy-carbohydrate-fiber-fat-fatty-acids-cholesterol-protein-and-amino-acids"
              target="_blank"
              rel="noopener noreferrer"
            >
              National Academies Dietary Reference Intakes
            </a>
            , about 14 g per 1,000 calories (≈25 g/day for women and ≈38 g/day for men ages 19–50).
            The optional “Fibermaxxing mode” (Standard × 1.5, capped at 50 g) is our own stretch
            setting and is not an official recommendation.
          </p>

          <h2>How guides are written and reviewed</h2>
          <ul>
            <li>Every gram figure on a guide is recomputed from the same dataset the calculator uses.</li>
            <li>Each guide lists its sources and the date its figures were last reviewed.</li>
            <li>
              We say “about” and show the portion weight, because real foods vary by brand, ripeness,
              and cooking.
            </li>
            <li>When we find an error, we fix the guide and update its review date.</li>
          </ul>

          <h2>What this site is not</h2>
          <p>
            GetFibermaxxing is for education and self-tracking. It covers food and fiber numbers only: no
            health conditions, medicines, or symptoms. It is not medical advice, so take questions
            about your own health to a qualified professional.
          </p>

          <h2>Advertising and affiliate links</h2>
          <p>
            The site does not currently carry ads or affiliate links. If we add them, they will be
            labeled on the page, and they will not change the fiber numbers or which foods we list.
          </p>

          <h2 id="updates">Corrections and updates</h2>
          <p>Recent changes to the guides, newest first:</p>
          <ul>
            <li>
              <strong>December 28, 2026.</strong> Corrected the{' '}
              <Link to="/fiber-in-popcorn">popcorn</Link>, <Link to="/fiber-in-kale">kale</Link>,{' '}
              <Link to="/fiber-in-sweet-potato">sweet potato</Link>, and{' '}
              <Link to="/fiber-in-black-beans">black bean</Link> pages, which treated different
              cooking methods or canned beans as having similar fiber. In the 30-day plan, renamed a
              chickpea salad that was labeled lentil and replaced two estimated vegetable figures with
              USDA values.
            </li>
            <li>
              <strong>December 23, 2026.</strong> Corrected frozen raspberries to about 6 g per cup
              (fresh is about 8 g) on the <Link to="/fibermaxxing-smoothie">smoothie</Link> and{' '}
              <Link to="/fiber-in-raspberries">raspberry</Link> pages, and added a table of common
              breakfasts and higher-fiber swaps.
            </li>
            <li>
              <strong>December 22, 2026.</strong> Narrowed the site to food and fiber numbers. Removed
              four guides and other passages that touched on health conditions, medicines, or symptoms,
              and renamed two versions of the 30-day plan.
            </li>
            <li>
              <strong>December 20, 2026.</strong> Daily targets now cite the National Academies
              Dietary Reference Intakes directly.
            </li>
            <li>
              <strong>December 17, 2026.</strong> Replaced the food table on{' '}
              <Link to="/fibermaxxing-foods">Fibermaxxing foods</Link> with a one-week shopping list,
              so it no longer repeats the <Link to="/fiber-in-foods">50-food table</Link>. Fixed a
              stated range that did not match its own example.
            </li>
            <li>
              <strong>December 4, 2026.</strong> Rewrote the seven core guides. Fixed smoothie totals
              that did not match their ingredient tables, filled in missing oatmeal rows, and removed
              repeated content between guides.
            </li>
          </ul>

          <h2>Contact and corrections</h2>
          <p>
            Spotted a wrong number or a broken link? Email{' '}
            <a href="mailto:hello@getfibermaxxing.com">hello@getfibermaxxing.com</a>. See also our{' '}
            <Link to="/privacy">Privacy Policy</Link> and <Link to="/terms">Terms</Link>.
          </p>
        </div>
      </article>
      <SiteFooter />
    </div>
  )
}
