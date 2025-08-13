import Head from 'next/head';
import Board from '../components/Board';

export default function Home() {
  return (
    <>
      <Head>
        <title>Trello Clone</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <main className="min-h-screen">
        <header className="bg-white border-b">
          <div className="container py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold">Trello Clone</h1>
            <a
              className="text-sm underline"
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </header>
        <section className="container py-6">
          <Board />
        </section>
      </main>
    </>
  );
}
