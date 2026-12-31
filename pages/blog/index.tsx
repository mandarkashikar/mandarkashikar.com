import { GetStaticProps } from 'next';
import path from 'path';
import fs from 'fs';
import Link from 'next/link';
import Head from 'next/head';

interface Lesson {
  day: number;
  date: string;
  title: string;
  readingTime: number;
}

interface Props {
  lessons: Lesson[];
}

export default function BlogIndex({ lessons }: Props) {
  return (
    <>
      <Head>
        <title>Decoding Agentic Commerce — A 90-Day Learning Program</title>
        <meta name="description" content="A structured 90-day learning program exploring agentic commerce, AI-powered shopping, and product management strategies." />
        <link rel="canonical" href="https://www.mandark.dev/blog" />
      </Head>
      <div className="min-h-screen bg-[var(--portfolio-bg)] text-[var(--portfolio-text)] transition-colors">
        {/* Header */}
        <header className="border-b border-[var(--portfolio-line)]">
          <div className="mx-auto max-w-4xl px-6 py-8">
            <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[var(--portfolio-faint)] transition-colors hover:text-[var(--portfolio-accent)]">
              <span aria-hidden="true">←</span> Back to home
            </Link>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-[var(--portfolio-text)] mb-2">Decoding Agentic Commerce</h1>
            <p className="text-lg text-[var(--portfolio-muted)]">A 90-day learning program for product managers</p>
            <p className="mt-2 text-sm text-[var(--portfolio-faint)]">By Mandar Kashikar</p>
            <p className="mt-1 text-sm text-[var(--portfolio-faint)]">I used AI to draft these lessons and reviewed each one before publishing.</p>
          </div>
        </header>

        {/* Main Content */}
        <main className="mx-auto max-w-4xl px-6 py-12">
          <div className="mb-12">
            <p className="text-[var(--portfolio-muted)] mb-6">
              Join this structured learning journey into agentic commerce. From basics to advanced orchestration, explore how AI agents are transforming e-commerce for SMBs.
            </p>
          </div>

          {/* Lessons Grid */}
          <div className="space-y-3">
            {lessons.map((lesson) => (
            <Link
              key={lesson.day}
              href={`/blog/${lesson.day}`}
              className="group block p-4 border border-[var(--portfolio-line)] rounded-lg bg-[var(--portfolio-surface)] transition-colors hover:border-[var(--portfolio-accent)] hover:bg-[var(--portfolio-surface-2)]"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-baseline gap-3 mb-2">
                    <span className="font-mono text-xs text-[var(--portfolio-faint)]">Day {lesson.day}/90</span>
                    <h3 className="text-lg font-semibold text-[var(--portfolio-text)] group-hover:text-[var(--portfolio-accent)]">{lesson.title}</h3>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-[var(--portfolio-faint)]">
                    <time dateTime={lesson.date}>{new Date(lesson.date).toLocaleDateString()}</time>
                    <span>{lesson.readingTime} min read</span>
                  </div>
                </div>
                <div className="ml-4 text-[var(--portfolio-accent)] transition-transform group-hover:translate-x-1">→</div>
              </div>
            </Link>
            ))}
          </div>

          {/* Progress */}
          <div className="mt-16 pt-8 border-t border-[var(--portfolio-line)]">
            <p className="text-sm text-[var(--portfolio-muted)]">
              Showing {lessons.length} of 90 lessons.
            </p>
          </div>
        </main>
      </div>
    </>
  );
}

export const getStaticProps: GetStaticProps = async () => {
  const filePath = path.join(process.cwd(), 'public', 'data', 'agentic-commerce-lessons.json');
  const fileContents = fs.readFileSync(filePath, 'utf8');
  const data = JSON.parse(fileContents);

  return {
    props: {
      lessons: data.lessons,
    },
  };
};
